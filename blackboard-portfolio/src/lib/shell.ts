import { flagCipher, shell, type ShellLine } from '../data';

/** Commands are looked up in a Map, so names like `constructor` find nothing. */
const commands = new Map<string, ShellLine[]>(Object.entries(shell.commands));

export function rot13(text: string): string {
  return text.replace(/[a-z]/gi, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
  });
}

/** Trims the input and collapses runs of spaces. Case is kept for the echo. */
export function normalize(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ');
}

export type ShellResult =
  | { kind: 'empty' }
  | { kind: 'clear' }
  | { kind: 'output'; command: string; lines: ShellLine[] };

export function run(raw: string): ShellResult {
  const command = normalize(raw);
  if (!command) return { kind: 'empty' };

  const key = command.toLowerCase();
  if (key === 'clear') return { kind: 'clear' };

  const known = commands.get(key);
  if (known) return { kind: 'output', command, lines: known };

  if (key.startsWith('submit ')) {
    const answer = key.slice('submit '.length);
    const lines = rot13(answer) === flagCipher ? shell.flagCaptured : shell.wrongFlag;
    return { kind: 'output', command, lines };
  }

  if (key.startsWith('cat ')) return { kind: 'output', command, lines: shell.noSuchFile };

  return { kind: 'output', command, lines: shell.notFound };
}
