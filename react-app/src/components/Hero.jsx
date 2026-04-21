export default function Hero() {
  return (
    <section className="section hero" id="top">
      <div className="hero-meta">
        <span className="tag">EST. 2021 · ROAST LOT #048</span>
      </div>
      <h1 className="hero-title">
        COFFEE,<br />
        <span className="outline">CUBED.</span>
      </h1>
      <p className="hero-sub">
        A small roastery on the east side. We pull shots, stack cups, and keep the line honest. Drop in between 7 and 4.
      </p>
      <div className="hero-row">
        <a className="btn btn-primary" href="#menu">See the menu</a>
        <a className="btn btn-ghost" href="#visit">34 Kiln Street →</a>
      </div>
      <div className="hero-stats">
        <div><strong>12</strong><span>origins on bar</span></div>
        <div><strong>4.9</strong><span>avg rating</span></div>
        <div><strong>7–16</strong><span>daily hours</span></div>
      </div>
    </section>
  );
}
