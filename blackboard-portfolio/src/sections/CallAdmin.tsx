import { useEffect, useRef } from 'react';
import { callAdmin, newTabHint, selfErase, shell } from '../data';
import { ChalkButton } from '../components/ChalkButton';

/** What is left on the board after it wiped itself. */
export function CallAdmin() {
  const title = useRef<HTMLHeadingElement>(null);

  // The page under the keyboard focus is gone: start again from here.
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
  }, []);

  return (
    <main className="call-admin">
      <div className="section call-admin__inner">
        <p className="call-admin__log">
          <span className="call-admin__prompt">{shell.prompt}</span> {selfErase.command}
        </p>
        <p className="call-admin__log call-admin__log--alert">{callAdmin.log}</p>
        <h1 ref={title} tabIndex={-1} className="chalk-title call-admin__title">
          {callAdmin.title}
        </h1>
        <div className="actions call-admin__actions">
          <ChalkButton href={callAdmin.whatsapp.href} target="_blank" rel="noopener" size="lg" tone="yellow" wobble={2} filled>
            {callAdmin.whatsapp.label}
            <span className="visually-hidden"> {newTabHint}</span>
          </ChalkButton>
          <ChalkButton href={callAdmin.email.href} size="lg" tone="white" wobble={1}>
            {callAdmin.email.label}
          </ChalkButton>
        </div>
      </div>
    </main>
  );
}
