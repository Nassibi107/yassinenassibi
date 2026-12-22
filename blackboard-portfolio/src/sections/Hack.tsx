import { shell } from '../data';
import { Shell } from '../components/Shell';
import { Sketch } from '../components/Sketch';

export function Hack() {
  return (
    <section id="shell" className="section">
      <div className="hack">
        <div className="hack__title">
          <h2 className="chalk-title chalk-title--steep tone-pink">{shell.title}</h2>
          <p className="hack__intro">{shell.intro}</p>
        </div>
        <Sketch svg={shell.lock} className="hack__lock" />
      </div>
      <Shell />
    </section>
  );
}
