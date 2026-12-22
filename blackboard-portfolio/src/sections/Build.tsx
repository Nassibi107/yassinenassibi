import { build } from '../data';
import { Sketch } from '../components/Sketch';

export function Build() {
  return (
    <section id="build" className="section">
      <div className="build">
        <div className="build__title">
          <h2 className="chalk-title tone-green">{build.title}</h2>
        </div>
        <ul className="build__list">
          {build.items.map((item) => (
            <li key={item}>
              <Sketch svg={build.tick} className="build__tick" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
