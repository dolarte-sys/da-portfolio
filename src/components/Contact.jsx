import { profile } from '../data.js';
import SplitWords from './SplitWords.jsx';

const heading = 'Have a product that needs building — or a manual process that needs to disappear?';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-inner">
        <span className="eyebrow">Contact</span>
        <h2 aria-label={heading}>
          <span aria-hidden="true"><SplitWords text={heading} /></span>
        </h2>
        <p>I’m happy to talk about full-stack roles, integrations and identity work.</p>
        <div className="hero-actions contact-actions">
          <a className="btn btn--light" href={`mailto:${profile.email}`}>Email me</a>
          {profile.linkedin && (
            <a className="btn btn--ghost-light" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          )}
          {profile.github && (
            <a className="btn btn--ghost-light" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          )}
        </div>
      </div>
      <footer className="container footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React &amp; GSAP</span>
      </footer>
    </section>
  );
}
