import Section from './Section.jsx';
import { projects } from '../data.js';

function Flow({ steps }) {
  return (
    <ol className="flow" aria-label="Data flow">
      {steps.map((s, i) => (
        <li key={s}>
          <span>{s}</span>
          {i < steps.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}
        </li>
      ))}
    </ol>
  );
}

export default function Projects() {
  return (
    <Section id="work" num="02" eyebrow="Selected work" title="Recent projects">
      <div className="projects">
        {projects.map((p, idx) => (
          <article key={p.name} className="project">
            <div className="project-media">
              <img src={p.image} alt={p.imageAlt} width="800" height="520" loading="lazy" />
            </div>
            <div className="project-body">
              <div className="project-meta">
                <span className="project-index">0{idx + 1}</span>
                <span className="pill pill--live">{p.status}</span>
              </div>
              <h3>{p.name}</h3>
              <p className="project-tag">{p.tag} · {p.company}</p>
              <p className="project-blurb">{p.blurb}</p>
              <Flow steps={p.flow} />
              <ul className="ticks">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <ul className="chips" aria-label="Tech stack">
                {p.stack.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
