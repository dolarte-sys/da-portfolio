export default function Section({ id, num, eyebrow, title, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="section-head">
          <span className="eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          {num && <span className="section-num" aria-hidden="true">{num}</span>}
        </header>
        {children}
      </div>
    </section>
  );
}
