import { profile } from '../data.js';
import SplitWords from './SplitWords.jsx';

export default function Hero() {
  return (
    <header id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="dot" aria-hidden="true" /> {profile.title} · {profile.location}
          </p>
          <h1 aria-label="I build web apps that quietly remove manual work.">
            <span aria-hidden="true">
              <SplitWords text="I build web apps that" />{' '}
              <em><SplitWords text="quietly remove" /></em>{' '}
              <SplitWords text="manual work." />
            </span>
          </h1>
          <p className="hero-lede">{profile.summary}</p>
          <div className="hero-actions">
            <a className="btn" href="#work">See selected work</a>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>

        <div className="hero-visual">
          <figure className="portrait" data-depth="0.6">
            <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="680" height="816" />
          </figure>

          <aside className="hero-card" aria-label="At a glance" data-depth="1.4">
            <div className="code-head">
              <span /><span /><span />
              <code>david.ts</code>
            </div>
            <pre className="code-body">
<span className="k">const</span> david = {'{'}{'\n'}
{'  '}role: <span className="s">'Full-Stack Engineer'</span>,{'\n'}
{'  '}stack: [<span className="s">'React'</span>, <span className="s">'Node.js'</span>,{'\n'}
{'          '}<span className="s">'Next.js'</span>, <span className="s">'TS'</span>],{'\n'}
{'  '}focus: [<span className="s">'APIs'</span>, <span className="s">'Auth'</span>, <span className="s">'Ops'</span>],{'\n'}
{'  '}openTo: <span className="s">'remote'</span>,{'\n'}
{'}'};
            </pre>
          </aside>

          <div className="hero-badge" data-depth="2">
            <strong>{profile.yearsExperience}</strong>
            <span>years<br />shipping</span>
          </div>
        </div>
      </div>
    </header>
  );
}
