import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { anatomy } from '../data.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// "Anatomy": the payroll tool's screen takes itself apart while you scroll.
// It starts flat like a screenshot, tilts into 3D and the layers fan out. On desktop the section
// then stays pinned while each layer slides out in turn and its card slides in from the left.
// Everything inside the stage is sized in em, so the scene scales with its container (cqw).

const TILT_X = 56; // degrees the page tips back
const SPIN_Z = -34; // degrees it turns in its own plane
const GAP = 5; // em between layers once exploded
const PULL = 10; // em the active layer slides out
const STEPS_AT = 3.4; // timeline time at which the layer-by-layer walkthrough starts
const DESKTOP = '(min-width: 961px)';
const MOTION_OK = '(prefers-reduced-motion: no-preference)';

const LOAD = [46, 62, 38, 21];

// Test boxes laid over the interface layer's regions (em, same grid as the interface).
const TEST_BOXES = [
  { top: 2.45, left: 1, width: 48, height: 2.5 },
  { top: 6.15, left: 1.3, width: 47.4, height: 11.1 },
  { top: 13.6, left: 2.7, width: 10.4, height: 2.6, running: true },
  { top: 2.75, left: 45.3, width: 3.6, height: 1.9 },
  { top: 18.1, left: 1.3, width: 47.4, height: 10.4 },
];

const em = (v) => Object.fromEntries(Object.entries(v).map(([k, n]) => [k, `${n}em`]));
const pad = (n) => String(n).padStart(2, '0');

const ICONS = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  tick: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8.5-8 9.5C7.5 20.5 4 17 4 12V6l8-3z" />,
  pulse: <path d="M3 12h4l2.5-6 5 12 2.5-6H21" />,
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15L6 16zM10 20.5a2 2 0 0 0 4 0" />,
  db: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

function LayerArt({ id, m }) {
  switch (id) {
    case 'interface':
      return (
        <div className="xi-app">
          <div className="xi-browser">
            <span />
            <span />
            <span />
            <p className="xi-url">{m.url}</p>
          </div>
          <div className="xi-nav">
            <strong>
              <i className="xi-logo" />
              {m.brand}
            </strong>
            <ul>
              {m.nav.map((n, k) => (
                <li key={n} className={k === 0 ? 'is-on' : undefined}>{n}</li>
              ))}
            </ul>
            <span className="xi-bell">
              <Icon name="bell" />
              <i>2</i>
            </span>
          </div>
          <div className="xi-hero">
            <div>
              <p className="xi-hero-eyebrow">{m.heroEyebrow}</p>
              <p className="xi-hero-title">{m.heroTitle}</p>
              <p className="xi-hero-text">{m.heroText}</p>
              <span className="xi-btn">{m.heroCta}</span>
            </div>
            <div className="xi-hero-art">
              <span />
              <span />
            </div>
          </div>
          <div className="xi-tiles">
            {m.tiles.map(([label, value], k) => (
              <div className="xi-tile" key={label}>
                <span className={`xi-tile-art xi-tile-${k}`}>{value}</span>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      );
    case 'tests':
      return (
        <div className="xi-tests">
          {TEST_BOXES.map((b, k) => (
            <span key={k} className={`xi-tbox${b.running ? ' xi-tbox-run' : ''}`} style={em(b)}>
              <i>
                {b.running ? '⟳' : '✓'} {m.tests[k]}
              </i>
            </span>
          ))}
          <p className="xi-tests-summary">{m.testsSummary}</p>
        </div>
      );
    case 'api':
      return (
        <div className="xi-api">
          <p className="xi-api-req">
            <i />
            {m.request}
          </p>
          <pre className="xi-code">
            <span className="k">query</span> <span className="f">PayrollRun</span>($id: <span className="t">ID!</span>) {'{'}
            {'\n  '}run(id: $id) {'{'}
            {'\n    '}status
            {'\n    '}transfers {'{'}
            {'\n      '}employee
            {'\n      '}amount
            {'\n      '}currency
            {'\n    }\n  }\n}'}
          </pre>
          <pre className="xi-code xi-code--res">
            {'{ '}<span className="s">"run"</span>{': {'}
            {'\n  '}<span className="s">"status"</span>: <span className="v">"READY"</span>,
            {'\n  '}<span className="s">"transfers"</span>: [
            {'\n    { '}<span className="s">"employee"</span>: <span className="v">"A. Cruz"</span>,
            {'\n      '}<span className="s">"amount"</span>: <span className="n">4250</span>,
            {'\n      '}<span className="s">"currency"</span>: <span className="v">"CHF"</span> {'},'}
            {'\n    …\n  ]\n}}'}
          </pre>
        </div>
      );
    case 'auth':
      return (
        <div className="xi-sec">
          <svg className="xi-shield" viewBox="0 0 120 140" aria-hidden="true">
            <path d="M60 6l48 18v40c0 32-21 58-48 70C33 122 12 96 12 64V24L60 6z" />
            <rect x="42" y="62" width="36" height="30" rx="5" />
            <path d="M49 62V52a11 11 0 0 1 22 0v10" />
            <circle cx="60" cy="77" r="4" />
          </svg>
          <ul className="xi-sec-list">
            {m.auth.map((s) => (
              <li key={s}>
                <Icon name="tick" />
                {s}
              </li>
            ))}
          </ul>
          <p className="xi-sec-status">
            <Icon name="shield" />
            {m.authStatus}
          </p>
        </div>
      );
    case 'integrations':
      return (
        <div className="xi-flow">
          <ol className="xi-flow-steps">
            {m.flow.map((f, k) => (
              <li key={f} className={k === 2 ? 'is-on' : undefined}>
                <span>{k + 1}</span>
                {f}
              </li>
            ))}
          </ol>
          <div className="xi-call">
            <p>
              <strong>{m.call[0]}</strong>
              {m.call[1]}
            </p>
            <span className="xi-call-status">{m.call[2]}</span>
          </div>
          <ul className="xi-also">
            {m.alsoConnected.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      );
    case 'data':
      return (
        <div className="xi-data">
          <p className="xi-data-head">
            <Icon name="db" />
            {m.table}
          </p>
          <div className="xi-table">
            {[m.tableHead, ...m.rows].map((row, r) => (
              <div key={row[0]} className={`xi-row${r === 0 ? ' xi-th' : ''}`}>
                {row.map((cell, c) => (
                  <span key={c} className={r > 0 && c === 2 ? `xi-st xi-st-${cell}` : undefined}>
                    {cell}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    case 'ops':
      return (
        <div className="xi-infra">
          <ul className="xi-racks">
            {m.servers.map((s, k) => (
              <li key={s}>
                <span className="xi-leds">
                  <i />
                  <i />
                </span>
                <span>{s}</span>
                <span className="xi-load">
                  <span style={{ width: `${LOAD[k]}%` }} />
                </span>
              </li>
            ))}
          </ul>
          <p className="xi-monitor">
            <Icon name="pulse" />
            {m.monitoring}
          </p>
        </div>
      );
    default:
      return null;
  }
}

export default function Anatomy() {
  const root = useRef(null);
  const { layers, mock } = anatomy;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MOTION_OK, desktop: DESKTOP }, (ctx) => {
        const { motion, desktop } = ctx.conditions;
        if (!motion) return;
        const q = gsap.utils.selector(root);
        const stage = q('.xi-stage')[0];
        const spin = q('.xi-spin')[0];
        const sheets = q('.xi-layer');
        const cards = q('.xi-card');
        const unit = () => parseFloat(getComputedStyle(spin).fontSize); // 1em in px

        let current = -2;
        const setActive = (idx) => {
          if (idx === current) return;
          const prev = current;
          current = idx;
          stage.classList.toggle('has-active', idx >= 0);
          sheets.forEach((el, i) => {
            el.classList.toggle('is-active', i === idx);
            el.classList.toggle('is-above', idx >= 0 && i < idx);
            gsap.to(el, { x: i === idx ? PULL * unit() : 0, duration: 0.6, ease: 'power3.out', overwrite: 'auto' });
          });
          // The outgoing card drops back to the left, the new one slides in from the left.
          if (prev >= 0) gsap.to(cards[prev], { x: -24, autoAlpha: 0, duration: 0.25, ease: 'power2.in', overwrite: true });
          if (idx >= 0) {
            gsap.fromTo(
              cards[idx],
              { x: -72, autoAlpha: 0 },
              { x: 0, autoAlpha: 1, duration: 0.6, delay: prev >= 0 ? 0.12 : 0, ease: 'power3.out', overwrite: true },
            );
          }
        };

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          // Timeline update (not ScrollTrigger's) so the walkthrough follows the smoothed scrub.
          onUpdate: desktop
            ? () => setActive(tl.time() < STEPS_AT ? -1 : Math.min(layers.length - 1, Math.floor(tl.time() - STEPS_AT)))
            : undefined,
          scrollTrigger: desktop
            ? {
                trigger: q('.xi-pin')[0],
                start: 'top top',
                end: () => `+=${window.innerHeight * 2.4}`,
                pin: true,
                scrub: 0.8,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              }
            : { trigger: stage, start: 'top 85%', end: 'bottom 40%', scrub: 0.8, invalidateOnRefresh: true },
        });

        // Flat "screenshot" → tilted 3D view → layers fanned out. Tiny z offsets keep the flat
        // stack in a stable order, with the interface on top.
        tl.fromTo(q('.xi-tilt'), { rotationX: 0, scale: 1 }, { rotationX: TILT_X, scale: 0.8, duration: 1.6, ease: 'power2.inOut' }, 0)
          .fromTo(spin, { rotationZ: 0 }, { rotationZ: SPIN_Z, duration: 1.6, ease: 'power2.inOut' }, 0)
          .fromTo(sheets, { z: (i) => -i * 2 }, { z: (i) => (3 - i) * GAP * unit(), duration: 2.2, ease: 'power2.inOut' }, 1)
          .fromTo(q('.xi-tag'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.06 }, 2.4);
        if (desktop) tl.to({}, { duration: layers.length + 0.4 }, STEPS_AT);

        return () => {
          gsap.killTweensOf([...sheets, ...cards]);
          gsap.set(cards, { clearProps: 'opacity,visibility,transform' });
          stage.classList.remove('has-active');
          sheets.forEach((el) => el.classList.remove('is-active', 'is-above'));
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section className="anatomy" id="anatomy" ref={root} aria-labelledby="anatomy-title">
      <div className="xi-pin">
        <div className="container xi-inner">
          <header className="xi-head">
            <span className="xi-sec-num" aria-hidden="true">01</span>
            <span className="eyebrow">{anatomy.eyebrow}</span>
            <h2 className="xi-title" id="anatomy-title">
              {anatomy.title} <em>{anatomy.titleAccent}</em>
            </h2>
            <p className="xi-text">{anatomy.text}</p>
          </header>

          <div className="xi-cards">
            {layers.map((l, i) => (
              <article key={l.id} className="xi-card">
                <p className="xi-card-top">
                  <span className="xi-num">{pad(i + 1)}</span>
                  <span className="xi-card-layer">{l.layer}</span>
                </p>
                <h3 className="xi-card-title">{l.title}</h3>
                <p className="xi-card-desc">{l.short}</p>
                <ul className="xi-card-stack" aria-label="Tools">
                  {l.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <a className="xi-card-link" href={l.href}>
                  {l.cta}
                  <span className="sr-only">: {l.title}</span>
                  <Icon name="arrow" />
                </a>
                <ol className="xi-card-steps" aria-hidden="true">
                  {layers.map((s, j) => (
                    <li key={s.id} className={j < i ? 'is-done' : j === i ? 'is-on' : undefined} />
                  ))}
                </ol>
              </article>
            ))}
          </div>

          <div className="xi-stage" aria-hidden="true">
            <div className="xi-tilt">
              <div className="xi-spin">
                {layers.map((l, i) => (
                  <div key={l.id} className={`xi-layer xi-layer-${l.id}`} style={{ '--i': i }}>
                    <div className="xi-sheet">
                      <LayerArt id={l.id} m={mock} />
                    </div>
                    <span className="xi-tag">
                      {pad(i + 1)} · {l.layer}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
