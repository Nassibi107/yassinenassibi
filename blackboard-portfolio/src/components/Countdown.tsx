import { useEffect, useRef, useState } from 'react';
import { selfErase } from '../data';
import { ChalkButton } from './ChalkButton';

const TICK_MS = 200;
const URGENT_MS = 10_000;
/** How long "Self-erase aborted." stays before the timer goes away. */
const ABORTED_MS = 2500;

function clock(ms: number): string {
  const s = Math.ceil(ms / 1000);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * The self-erase timer, fixed in the corner of the screen. Time only runs
 * while the tab is visible, so a page opened in the background is not wiped
 * before anyone reads it. Renders nothing until the page is interactive.
 */
export function Countdown({ onExpire }: { onExpire: () => void }) {
  const total = selfErase.seconds * 1000;
  const [mounted, setMounted] = useState(false);
  const [left, setLeft] = useState(total);
  const [status, setStatus] = useState<'running' | 'aborted' | 'gone'>('running');
  const [announce, setAnnounce] = useState('');
  const remaining = useRef(total);
  const expire = useRef(onExpire);

  useEffect(() => {
    expire.current = onExpire;
  });

  // Appear after hydration, then tell screen readers once that time is running.
  useEffect(() => {
    setMounted(true);
    const intro = selfErase.abortable ? `${selfErase.intro} ${selfErase.introAbort}` : selfErase.intro;
    const id = window.setTimeout(() => setAnnounce(intro), 800);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (status !== 'running') return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      if (document.visibilityState === 'visible') remaining.current -= now - last;
      last = now;
      const ms = Math.max(0, remaining.current);
      setLeft(ms);
      if (ms <= URGENT_MS) setAnnounce(selfErase.warning);
      if (ms === 0) {
        window.clearInterval(id);
        expire.current();
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [status]);

  useEffect(() => {
    if (status !== 'aborted') return;
    const id = window.setTimeout(() => setStatus('gone'), ABORTED_MS);
    return () => window.clearTimeout(id);
  }, [status]);

  function abort() {
    setStatus('aborted');
    setAnnounce(selfErase.aborted);
  }

  if (!mounted || status === 'gone') return null;

  const urgent = status === 'running' && left <= URGENT_MS;
  return (
    <div className={`countdown${urgent ? ' countdown--urgent' : ''}`}>
      {status === 'aborted' ? (
        <p className="countdown__text" aria-hidden="true">
          {selfErase.aborted}
        </p>
      ) : (
        <>
          <p className="countdown__text">
            {selfErase.label} <span className="countdown__time">{clock(left)}</span>
          </p>
          {selfErase.abortable && (
            <ChalkButton size="sm" tone="pink" wobble={1} onClick={abort}>
              {selfErase.abort}
              <span className="visually-hidden"> {selfErase.abortHint}</span>
            </ChalkButton>
          )}
        </>
      )}
      <span className="visually-hidden" aria-live="polite">
        {announce}
      </span>
    </div>
  );
}
