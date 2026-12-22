import { useEffect, useRef, useState } from 'react';
import { system, type Flow, type MapNode, type Step } from '../data';
import { prefersReducedMotion } from '../lib/motion';
import { ChalkButton } from './ChalkButton';
import { Sketch } from './Sketch';

/** One new step every 750ms. The dot glides to it in 480ms (see CSS). */
const STEP_MS = 750;

/** Where each node sits on system-map.svg, in % of the map's width and height. */
const NODES: Record<MapNode, { left: number; top: number }> = {
  browser: { left: 2.8, top: 19.3 },
  api: { left: 38.3, top: 19.3 },
  db: { left: 75, top: 20 },
  queue: { left: 39.1, top: 51.7 },
  socket: { left: 2.8, top: 76.4 },
  worker: { left: 38.3, top: 76.4 },
  stripe: { left: 75, top: 76.4 },
};

const flows: Flow[] = system.flows;
const firstFlow = flows[0]!;

/** Keys include the run's id, so switching runs replaces every row. */
function Steps({ run, steps }: { run: string; steps: Step[] }) {
  return steps.map((s, i) => (
    <li key={`${run}-${i}`} className={`tone-${s.tone}`}>
      <span className="sim__where">{s.node}</span>
      <span className="sim__what">{s.text}</span>
    </li>
  ));
}

/**
 * Jooga as a simplified simulation: a yellow dot travels the system map
 * while the steps are written next to it. Pure animation, no requests.
 */
export function SystemMap() {
  const [flow, setFlow] = useState<Flow>(firstFlow);
  // Start on the finished "Book a pitch" run so the area is never empty.
  const [step, setStep] = useState(firstFlow.steps.length - 1);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearInterval(timer.current), []);

  function play(next: Flow) {
    window.clearInterval(timer.current);
    setFlow(next);
    const last = next.steps.length - 1;
    if (prefersReducedMotion()) {
      setStep(last);
      return;
    }
    setStep(0);
    let shown = 0;
    timer.current = window.setInterval(() => {
      shown += 1;
      setStep(shown);
      if (shown >= last) window.clearInterval(timer.current);
    }, STEP_MS);
  }

  const visible = flow.steps.slice(0, step + 1);
  const at = NODES[visible[visible.length - 1]?.node ?? 'browser'];

  return (
    <>
      <div className="sim__controls">
        {flows.map((f) => (
          <ChalkButton key={f.id} tone={f.tone} aria-pressed={f.id === flow.id} onClick={() => play(f)}>
            {f.label}
          </ChalkButton>
        ))}
      </div>

      <div className="sim">
        <div className="sim__board">
          <div className="sim__map">
            <Sketch svg={system.map} />
            <div className="sim__dot" aria-hidden="true" style={{ left: `${at.left}%`, top: `${at.top}%` }} />
          </div>
        </div>

        <div className="sim__trace">
          {/* Invisible copies of every run hold the height of the longest one, so the page never jumps. */}
          {flows.map((f) => (
            <ol key={f.id} className="sim__steps sim__steps--ghost" aria-hidden="true">
              <Steps run={f.id} steps={f.steps} />
            </ol>
          ))}
          <ol className="sim__steps" aria-label={system.stepsLabel} aria-live="polite">
            <Steps run={flow.id} steps={visible} />
          </ol>
        </div>
      </div>
    </>
  );
}
