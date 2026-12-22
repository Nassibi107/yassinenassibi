import { experience } from '../data';
import { Lines } from '../components/Lines';
import { Sketch } from '../components/Sketch';

export function Experience() {
  const { jobs, school } = experience;
  return (
    <section id="experience" className="section">
      <h2 className="chalk-title chalk-title--steep tone-pink">{experience.title}</h2>
      <div className="jobs">
        {jobs.map((job, i) => (
          <article key={job.company} className={`job tone-${job.tone}`}>
            <div className="job__head">
              <h3 className="job__company">{job.company}</h3>
              {i < jobs.length - 1 && (
                <div className="job__arrow" aria-hidden="true">
                  <Sketch svg={experience.arrow} />
                </div>
              )}
            </div>
            <p className="job__role">
              <Lines lines={job.role} />
            </p>
            <p className="job__text">{job.text}</p>
          </article>
        ))}
      </div>
      <p className="section__note">
        <span className="school-label">{school.label}</span> {school.text}
      </p>
    </section>
  );
}
