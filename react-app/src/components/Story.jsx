const bullets = [
  '01 Direct-trade green from four farms',
  '02 Roasted within 10 days of every bag sold',
  '03 Ceramic-only service, no paper on bar',
  '04 A real person on the grinder, always',
];

const specs = [
  ['Roaster', 'Probat L12'],
  ['Grinder', 'EK43S'],
  ['Machine', 'La Marzocco KB90'],
  ['Water', 'Third Wave, re-min.'],
  ['Milk', 'Local, 4.5% fat'],
  ['Beans', 'Ethiopia · Colombia · Kenya'],
];

export default function Story() {
  return (
    <section className="section story" id="story">
      <div className="story-grid">
        <div className="story-copy">
          <span className="eyebrow">02 / STORY</span>
          <h2>We roast in a<br />concrete box.</h2>
          <p>Block &amp; Brew started as a weekend cart in a parking lot behind a hardware store. Six years later, we roast three days a week in a converted loading bay and pour from a counter made of reclaimed terrazzo.</p>
          <p>Everything here is squared off on purpose. Our cups, our bar, our signage. We like things you can stack.</p>
          <ul className="story-list">
            {bullets.map((b) => {
              const [num, ...rest] = b.split(' ');
              return <li key={num}><span>{num}</span>{rest.join(' ')}</li>;
            })}
          </ul>
        </div>
        <aside className="story-spec">
          {specs.map(([k, v]) => (
            <div className="spec-row" key={k}><span>{k}</span><strong>{v}</strong></div>
          ))}
        </aside>
      </div>
    </section>
  );
}
