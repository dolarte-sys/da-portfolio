import { useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { network } from '../data.js';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const W = 1120;
const H = 560;
const TOP = 86;
const BOTTOM = 24;
const X0 = 40;
const LAYER_GAP = 236;

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');

function buildGraph() {
  const last = network.layers.length - 1;
  const nodes = [];
  network.layers.forEach((layer, li) => {
    const n = layer.nodes.length;
    layer.nodes.forEach((label, i) => {
      nodes.push({
        id: label,
        key: slug(label),
        label,
        layer: li,
        isOutput: li === last,
        x: X0 + li * LAYER_GAP,
        y: TOP + ((H - TOP - BOTTOM) * (i + 0.5)) / n,
      });
    });
  });
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  const curve = (a, b) => {
    const dx = (b.x - a.x) * 0.5;
    return `M${a.x},${a.y} C${a.x + dx},${a.y} ${b.x - dx},${b.y} ${b.x},${b.y}`;
  };

  // Faint fully-connected mesh between neighbouring layers (pure decoration).
  const mesh = [];
  for (let li = 0; li < last; li++) {
    const from = nodes.filter((n) => n.layer === li);
    const to = nodes.filter((n) => n.layer === li + 1);
    from.forEach((a) => to.forEach((b) => mesh.push(curve(a, b))));
  }

  // Real, weighted connections.
  const edges = network.edges.map(([f, t], i) => ({
    id: `e${i}`,
    from: f,
    to: t,
    d: curve(byId[f], byId[t]),
  }));

  const outgoing = {};
  const incoming = {};
  edges.forEach((e) => {
    (outgoing[e.from] ||= []).push(e);
    (incoming[e.to] ||= []).push(e);
  });

  return { nodes, byId, mesh, edges, outgoing, incoming, last };
}

// Every node upstream and downstream of `id`.
function trace(graph, id) {
  const walk = (start, map, key) => {
    const seen = new Set();
    const stack = [start];
    while (stack.length) {
      const cur = stack.pop();
      (map[cur] || []).forEach((e) => {
        const next = e[key];
        if (!seen.has(next)) {
          seen.add(next);
          stack.push(next);
        }
      });
    }
    return seen;
  };
  const up = walk(id, graph.incoming, 'from');
  const down = walk(id, graph.outgoing, 'to');
  const upSet = new Set([...up, id]);
  const downSet = new Set([...down, id]);
  const edges = new Set(
    graph.edges
      .filter((e) => (upSet.has(e.from) && upSet.has(e.to)) || (downSet.has(e.from) && downSet.has(e.to)))
      .map((e) => e.id)
  );
  return { nodes: new Set([...up, ...down, id]), edges, down };
}

export default function SkillNetwork() {
  const graph = useMemo(buildGraph, []);
  const [active, setActive] = useState(null);
  const root = useRef(null);
  const pulses = useRef(null);

  const lit = useMemo(() => (active ? trace(graph, active) : null), [active, graph]);
  const activeNode = active ? graph.byId[active] : null;
  const reaches = activeNode
    ? activeNode.isOutput
      ? []
      : network.layers[graph.last].nodes.filter((o) => lit.down.has(o))
    : [];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root);
        const edgeEls = Object.fromEntries(q('.nn-edge').map((el) => [el.dataset.id, el]));

        // Draw-in on first view: mesh fades, nodes pop in layer by layer, edges draw.
        q('.nn-edge').forEach((el) => {
          const len = el.getTotalLength();
          gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
        });
        const intro = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        });
        // fromTo with explicit end values, so a dev-mode double mount can't
        // capture an already-hidden state as the end state.
        intro
          .fromTo(q('.nn-layer-label'), { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.5 })
          .fromTo(q('.nn-mesh'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 0)
          .fromTo(
            q('.nn-node'),
            { scale: 0, autoAlpha: 0, transformOrigin: '50% 50%' },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 0.5,
              ease: 'back.out(2)',
              stagger: { each: 0.025, from: 'start' },
            },
            0.2
          )
          .to(
            q('.nn-edge'),
            { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.012 },
            0.5
          )
          .add(() => q('.nn-edge').forEach((el) => gsap.set(el, { clearProps: 'strokeDasharray,strokeDashoffset' })));

        // Forward passes: a signal travels from an input along real edges to an output.
        const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
        const inputs = graph.nodes.filter((n) => n.layer === 0).map((n) => n.id);
        const NS = 'http://www.w3.org/2000/svg';

        const flash = (id) => {
          const ring = q(`.nn-ring[data-id="${graph.byId[id].key}"]`)[0];
          if (ring) {
            gsap.fromTo(
              ring,
              { scale: 1, autoAlpha: 0.9, transformOrigin: '50% 50%' },
              { scale: 2.8, autoAlpha: 0, duration: 0.7, ease: 'power2.out' }
            );
          }
        };

        const fire = () => {
          if (!pulses.current) return;
          let at = pick(inputs);
          const route = [];
          while (graph.outgoing[at]?.length) {
            const e = pick(graph.outgoing[at]);
            route.push(e);
            at = e.to;
          }
          const dot = document.createElementNS(NS, 'circle');
          dot.setAttribute('r', '4');
          dot.setAttribute('class', 'nn-pulse');
          pulses.current.appendChild(dot);

          flash(route[0].from);
          const tl = gsap.timeline({ onComplete: () => dot.remove() });
          route.forEach((e) => {
            tl.to(dot, {
              duration: 0.38 + Math.random() * 0.2,
              ease: 'none',
              motionPath: { path: edgeEls[e.id], align: edgeEls[e.id], alignOrigin: [0.5, 0.5] },
            }).add(() => flash(e.to));
          });
          tl.to(dot, { autoAlpha: 0, duration: 0.2 });
        };

        const loop = gsap.timeline({ repeat: -1, paused: true });
        loop.call(fire).to({}, { duration: 0.55 });
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top 80%',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [graph] }
  );

  const nodeClass = (n) =>
    ['nn-node', n.isOutput && 'is-output', lit && (lit.nodes.has(n.id) ? 'is-lit' : 'is-dim'), active === n.id && 'is-active']
      .filter(Boolean)
      .join(' ');

  return (
    <div className="nn" ref={root}>
      <span className="nn-swipe" aria-hidden="true">Swipe to see all layers →</span>
      <div className="nn-scroll">
        <svg
          className={`nn-svg ${lit ? 'has-active' : ''}`}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Neural-network diagram of my skills: languages feed frameworks, which feed data and services, then security and operations, producing web apps, payments, identity and access, and production operations."
        >
          <defs>
            <radialGradient id="nn-out" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#e07a3f" stopOpacity="0.35" />
              <stop offset="1" stopColor="#e07a3f" stopOpacity="0" />
            </radialGradient>
          </defs>

          {network.layers.map((l, li) => (
            <g key={l.label} className="nn-layer-label" transform={`translate(${X0 + li * LAYER_GAP} 28)`}>
              <text className="nn-layer-index">L{li}</text>
              <text className="nn-layer-name" y="20">{l.label}</text>
            </g>
          ))}

          <g className="nn-mesh">
            {graph.mesh.map((d, i) => <path key={i} d={d} />)}
          </g>

          <g className="nn-edges">
            {graph.edges.map((e) => (
              <path
                key={e.id}
                data-id={e.id}
                d={e.d}
                className={`nn-edge ${lit ? (lit.edges.has(e.id) ? 'is-lit' : 'is-dim') : ''}`}
              />
            ))}
          </g>

          <g ref={pulses} className="nn-pulses" />

          {graph.nodes.map((n) => (
            <g
              key={n.id}
              className={nodeClass(n)}
              transform={`translate(${n.x} ${n.y})`}
              tabIndex={0}
              role="button"
              aria-label={n.label}
              aria-pressed={active === n.id}
              onMouseEnter={() => setActive(n.id)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(n.id)}
              onBlur={() => setActive(null)}
              onClick={() => setActive((a) => (a === n.id ? null : n.id))}
            >
              {n.isOutput && <circle className="nn-glow" r="26" fill="url(#nn-out)" />}
              <circle className="nn-ring" data-id={n.key} r={n.isOutput ? 10 : 7} />
              <circle className="nn-hit" r="18" />
              <circle className="nn-dot" r={n.isOutput ? 10 : 6.5} />
              <text className="nn-label" x={n.isOutput ? 20 : 14} y="4.5">{n.label}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="nn-readout" aria-live="polite">
        {activeNode ? (
          <>
            <span className="nn-readout-layer">{network.layers[activeNode.layer].label}</span>
            <strong>{activeNode.label}</strong>
            {reaches.length > 0 && (
              <span className="nn-readout-path">
                → feeds into {reaches.join(' · ')}
              </span>
            )}
            {activeNode.isOutput && (
              <span className="nn-readout-path">← built from {lit.nodes.size - 1} connected skills</span>
            )}
          </>
        ) : (
          <span className="nn-readout-hint">
            <span className="nn-readout-dot" /> Hover or tap a node to trace how it connects to what I deliver.
          </span>
        )}
      </div>
    </div>
  );
}
