import { marquee } from '../data.js';

export default function Marquee() {
  // The list is rendered twice so the loop can wrap seamlessly.
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee" aria-label="Technologies I work with">
      <ul className="marquee-track">
        {items.map((t, i) => (
          <li key={t + i} aria-hidden={i >= marquee.length}>
            {t}<span className="marquee-sep" aria-hidden="true">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
