import { system } from '../data';
import { SystemMap } from '../components/SystemMap';

export function System() {
  return (
    <section id="system" className="section">
      <h2 className="chalk-title tone-white">{system.title}</h2>
      <p className="section__intro">{system.intro}</p>
      <SystemMap />
    </section>
  );
}
