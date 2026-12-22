import { useRef, useState } from 'react';
import { ledge } from './data';
import { prefersReducedMotion } from './lib/motion';
import { BoardWipe } from './components/BoardWipe';
import { ChalkFilter } from './components/ChalkFilter';
import { Countdown } from './components/Countdown';
import { Sketch } from './components/Sketch';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { System } from './sections/System';
import { Work } from './sections/Work';
import { Skills } from './sections/Skills';
import { Experience } from './sections/Experience';
import { Build } from './sections/Build';
import { Hack } from './sections/Hack';
import { Contact } from './sections/Contact';
import { CallAdmin } from './sections/CallAdmin';

/** live: the portfolio. wiping: the eraser is at work. wiped: only "Call admin" is left. */
type Stage = 'live' | 'wiping' | 'wiped';

export default function App() {
  const board = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>('live');
  const [overlay, setOverlay] = useState(false);

  function wipeToTop() {
    setStage('wiped');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function expire() {
    // Less motion: skip the show and go straight to the wiped board.
    if (prefersReducedMotion()) {
      wipeToTop();
      return;
    }
    setStage('wiping');
    setOverlay(true);
  }

  const classes = ['board', stage === 'wiping' && 'is-wiping', stage === 'wiped' && 'is-wiped'];
  return (
    <div ref={board} className={classes.filter(Boolean).join(' ')}>
      <ChalkFilter />
      {stage === 'live' && <Countdown onExpire={expire} />}

      {stage === 'wiped' ? (
        <CallAdmin />
      ) : (
        <div className="board__live" inert={stage === 'wiping'}>
          <Header />
          <main>
            <Hero />
            <System />
            <Work />
            <Skills />
            <Experience />
            <Build />
            <Hack />
            <Contact />
          </main>
        </div>
      )}

      {/* The wooden ledge, with chalk sticks resting on it. */}
      <div className="shelf">
        <div className="section">
          <Sketch svg={ledge.chalkSticks} className="chalk-sticks" />
        </div>
      </div>
      <div className="ledge" aria-hidden="true" />

      {overlay && <BoardWipe board={board} onCovered={wipeToTop} onFinished={() => setOverlay(false)} />}
    </div>
  );
}
