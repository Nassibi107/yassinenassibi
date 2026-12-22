import { newTabHint, work } from '../data';
import { Sketch } from '../components/Sketch';

export function Work() {
  return (
    <section id="work" className="section">
      <h2 className="chalk-title chalk-title--steep tone-yellow">{work.title}</h2>
      <div className="work">
        {work.projects.map((project) => (
          <article key={project.name} className={`project tone-${project.tone}`}>
            <Sketch svg={project.sketch} className="project__sketch" />
            <h3 className="project__name">{project.name}</h3>
            <p className="project__text">{project.description}</p>
            <p className="project__stack">{project.stack.join(', ')}</p>
            {project.url && (
              <p className="project__link">
                <a href={project.url} target="_blank" rel="noopener">
                  {work.linkLabel}
                  <span className="visually-hidden">
                    : {project.name} {newTabHint}
                  </span>
                </a>
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
