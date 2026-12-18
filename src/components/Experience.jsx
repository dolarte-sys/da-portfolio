import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Section from './Section.jsx';
import { experience, education } from '../data.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Experience = a career chart (every role as a bar across the years) on top of a ledger
// (one row per role, click to expand). Clicking a bar opens and scrolls to its ledger row.

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
const now = new Date();
const NOW = now.getFullYear() * 12 + now.getMonth();

// "Sep 2025 – Present" → month indexes (year * 12 + month); end is null while current.
function parsePeriod(period) {
  const [from, to] = period.split(/\s*[–-]\s*/);
  const toIndex = (text) => {
    const [mon, year] = text.trim().split(/\s+/);
    return Number(year) * 12 + MONTHS[mon.slice(0, 3).toLowerCase()];
  };
  return { start: toIndex(from), end: /present/i.test(to) ? null : toIndex(to) };
}

function duration(start, end) {
  const months = (end ?? NOW) - start + 1;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return [y && `${y} yr`, m && `${m} mo`].filter(Boolean).join(' ');
}

function yearRange(start, end) {
  const a = Math.floor(start / 12);
  if (end === null) return `${a}–now`;
  const b = Math.floor(end / 12);
  return a === b ? `${a}` : `${a}–${String(b).slice(2)}`;
}

const jobs = experience.map((job, i) => ({ ...job, id: `job-${i}`, ...parsePeriod(job.period) }));
const FIRST = Math.floor(Math.min(...jobs.map((j) => j.start)) / 12) * 12; // January of the first year
const SPAN = NOW + 1 - FIRST;
const pct = (month) => ((month - FIRST) / SPAN) * 100;
const YEARS = Array.from({ length: Math.floor(NOW / 12) - FIRST / 12 + 1 }, (_, k) => FIRST / 12 + k);

function CareerChart({ open, onPick }) {
  return (
    <div className="career">
      <div className="career-meta">
        <span className="mono">
          {FIRST / 12} – today · {jobs.length} roles
        </span>
        <span className="career-key">
          <i aria-hidden="true" /> Current role
        </span>
      </div>

      <div className="career-plot">
        <div className="career-axis" aria-hidden="true">
          {YEARS.map((y) => (
            <span
              key={y}
              className={[y % 2 && 'is-odd', pct(y * 12) > 86 && 'is-near-end'].filter(Boolean).join(' ') || undefined}
              style={{ left: `${pct(y * 12)}%` }}
            >
              {y}
            </span>
          ))}
          <span className="career-now" style={{ left: '100%' }}>now</span>
        </div>

        <ol className="career-rows">
          {jobs.map((job) => {
            const left = pct(job.start);
            const right = pct((job.end ?? NOW) + 1);
            const late = right > 80; // label goes before the bar when the bar ends near the edge
            return (
              <li key={job.id}>
                <button
                  type="button"
                  className={`career-row${job.current ? ' is-current' : ''}${open.has(job.id) ? ' is-open' : ''}`}
                  onClick={() => onPick(job.id)}
                  aria-controls={job.id}
                >
                  <span className="career-label">
                    <strong>{job.short}</strong>
                    <span>{job.role}</span>
                  </span>
                  <span className="career-track">
                    {YEARS.map((y) => (
                      <i key={y} className="career-tick" style={{ left: `${pct(y * 12)}%` }} aria-hidden="true" />
                    ))}
                    <span className="career-bar" style={{ left: `${left}%`, width: `${right - left}%` }} />
                    <span
                      className={`career-dur${late ? ' is-before' : ''}`}
                      style={late ? { right: `${100 - left}%` } : { left: `${right}%` }}
                    >
                      {duration(job.start, job.end)}
                    </span>
                  </span>
                  <span className="sr-only">, {job.period}. Show details.</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function Ledger({ open, toggle }) {
  return (
    <ol className="ledger">
      {jobs.map((job) => {
        const isOpen = open.has(job.id);
        return (
          <li key={job.id} id={job.id} className={`ledger-item${isOpen ? ' is-open' : ''}${job.current ? ' is-current' : ''}`}>
            <h3>
              <button
                type="button"
                className="ledger-row"
                aria-expanded={isOpen}
                aria-controls={`${job.id}-panel`}
                id={`${job.id}-btn`}
                onClick={() => toggle(job.id)}
              >
                <span className="ledger-years">{yearRange(job.start, job.end)}</span>
                <span className="ledger-main">
                  <span className="ledger-role">{job.role}</span>
                  <span className="ledger-where">
                    {job.company} <span>· {job.location}</span>
                  </span>
                </span>
                <span className="ledger-period">
                  {job.period}
                  <br />
                  {duration(job.start, job.end)}
                </span>
                <span className="ledger-icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="ledger-panel" id={`${job.id}-panel`} role="region" aria-labelledby={`${job.id}-btn`}>
              <div>
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function Experience() {
  const root = useRef(null);
  const [open, setOpen] = useState(() => new Set(jobs.filter((j) => j.current).map((j) => j.id)));

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const pick = (id) => {
    setOpen((prev) => new Set(prev).add(id));
    const row = document.getElementById(id);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    row.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    row.classList.remove('is-flash');
    void row.offsetWidth; // restart the highlight animation
    row.classList.add('is-flash');
    document.getElementById(`${id}-btn`).focus({ preventScroll: true });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root);
        gsap.fromTo(
          q('.career-bar'),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, scrollTrigger: { trigger: q('.career')[0], start: 'top 80%' } }
        );
        gsap.fromTo(
          q('.career-dur'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.4, stagger: 0.08, delay: 0.5, scrollTrigger: { trigger: q('.career')[0], start: 'top 80%' } }
        );
        gsap.fromTo(
          q('.ledger-item'),
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: q('.ledger')[0], start: 'top 85%' } }
        );
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <Section id="experience" num="03" eyebrow="Career" title="Experience">
      <div ref={root}>
        <CareerChart open={open} onPick={pick} />
        <Ledger open={open} toggle={toggle} />
      </div>

      <div className="extras">
        <div className="extra">
          <span className="eyebrow">Education</span>
          <h3>{education.degree}</h3>
          <p>{education.school}, {education.location} · {education.period}</p>
        </div>
      </div>
    </Section>
  );
}
