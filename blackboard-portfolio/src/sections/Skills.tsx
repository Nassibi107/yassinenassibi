import { skills } from '../data';

export function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="chalk-title tone-white">{skills.title}</h2>
      <ul className="skills">
        {skills.layers.map((row) => (
          <li key={row.layer} className={`skill tone-${row.tone}`}>
            <h3 className="skill__layer">{row.layer}</h3>
            <p className="skill__tools">{row.tools}</p>
          </li>
        ))}
      </ul>
      <p className="section__note">{skills.note}</p>
    </section>
  );
}
