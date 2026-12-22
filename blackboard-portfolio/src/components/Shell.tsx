import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { shell, type ShellLine } from '../data';
import { normalize, run } from '../lib/shell';
import { ChalkButton } from './ChalkButton';

/** Older lines scroll away. */
const MAX_LINES = 80;

type Entry = ShellLine & { id: number };

const echo = (command: string): ShellLine => ({ text: `$ ${command}`, tone: 'muted' });

function opening(): ShellLine[] {
  const first = run(shell.firstCommand);
  return first.kind === 'output' ? [shell.welcome, echo(first.command), ...first.lines] : [shell.welcome];
}

/**
 * A small fake terminal. Input is always printed as text, never as HTML.
 * Arrow up and down walk through earlier commands.
 */
export function Shell() {
  const inputId = useId();
  const nextId = useRef(0);
  const number = (lines: ShellLine[]): Entry[] => lines.map((l) => ({ ...l, id: nextId.current++ }));

  const [lines, setLines] = useState<Entry[]>(() => number(opening()));
  const [value, setValue] = useState('');
  const screen = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const cursor = useRef(0);

  // Keep the newest line in view.
  useEffect(() => {
    const el = screen.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines]);

  function exec(raw: string) {
    setValue('');
    const result = run(raw);
    if (result.kind === 'empty') return;

    history.current.push(normalize(raw));
    cursor.current = history.current.length;

    if (result.kind === 'clear') {
      setLines([]);
      return;
    }
    const added = number([echo(result.command), ...result.lines]);
    setLines((prev) => [...prev, ...added].slice(-MAX_LINES));
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    exec(value);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    const past = history.current;
    if (!past.length || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
    event.preventDefault();
    const move = event.key === 'ArrowUp' ? -1 : 1;
    cursor.current = Math.min(past.length, Math.max(0, cursor.current + move));
    setValue(past[cursor.current] ?? '');
  }

  return (
    <div className="shell">
      <div ref={screen} className="shell__screen" role="log" aria-label={shell.outputLabel} tabIndex={0}>
        {lines.map((l) =>
          l.columns ? (
            <div key={l.id} className={`shell__line shell__line--columns tone-${l.tone}`}>
              <span>{l.columns[0]}</span>
              <span>{l.columns[1]}</span>
            </div>
          ) : (
            <div key={l.id} className={`shell__line tone-${l.tone}`}>
              {l.text}
            </div>
          ),
        )}
      </div>

      <form className="shell__prompt" onSubmit={onSubmit}>
        <label htmlFor={inputId} className="shell__label">
          {shell.prompt}
          <span className="visually-hidden"> {shell.inputHint}</span>
        </label>
        <input
          id={inputId}
          className="shell__input"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={shell.placeholder}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
        />
      </form>

      <div className="shell__keys">
        {shell.shortcuts.map((command) => (
          <ChalkButton key={command} size="sm" tone="muted" wobble={2} onClick={() => exec(command)}>
            {command}
          </ChalkButton>
        ))}
      </div>
    </div>
  );
}
