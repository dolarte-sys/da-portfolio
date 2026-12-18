import Section from './Section.jsx';
import { experience, education, languages } from '../data.js';

export default function Experience() {
  return (
    <Section id="experience" num="02" eyebrow="Career" title="Experience">
      <div className="timeline-wrap">
      <span className="timeline-progress" aria-hidden="true" />
      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.company + job.period} className={`job ${job.current ? 'job--current' : ''}`}>
            <div className="job-when">
              <span>{job.period}</span>
            </div>
            <div className="job-body">
              <h3>{job.role}</h3>
              <p className="job-where">{job.company} <span>· {job.location}</span></p>
              <ul>
                {job.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      </div>

      <div className="extras">
        <div className="extra">
          <span className="eyebrow">Education</span>
          <h3>{education.degree}</h3>
          <p>{education.school}, {education.location} · {education.period}</p>
        </div>
        <div className="extra">
          <span className="eyebrow">Languages</span>
          <ul className="lang">
            {languages.map((l) => (
              <li key={l.name}><strong>{l.name}</strong> <span>{l.level}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
