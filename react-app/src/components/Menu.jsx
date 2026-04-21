const items = [
  { idx: 'A1', name: 'Espresso', desc: '18g in, 36g out, 27s. Single or double.', price: '$3.50', sw: 'sw-espresso' },
  { idx: 'A2', name: 'Flat White', desc: 'Double ristretto, 140ml silk milk, no foam.', price: '$5.25', sw: 'sw-milk' },
  { idx: 'A3', name: 'The House Brick', desc: 'Four oz. espresso slab over block ice, orange peel, a spoon of demerara. Our signature — served in the cube cup.', price: '$7.00', sw: 'sw-house', wide: true },
  { idx: 'A4', name: 'Cold Brew', desc: '18-hour steep. Ethiopian Guji. Straight black.', price: '$4.75', sw: 'sw-cold' },
  { idx: 'A5', name: 'Cortado', desc: 'Equal parts shot and steamed milk. 4oz.', price: '$4.50', sw: 'sw-cortado' },
  { idx: 'A6', name: 'Drip of the Day', desc: 'Rotating single origin. Ask the bar.', price: '$3.75', sw: 'sw-drip' },
];

export default function Menu() {
  return (
    <section className="section menu" id="menu">
      <div className="section-head">
        <span className="eyebrow">01 / MENU</span>
        <h2>Built for the bar.</h2>
        <p>Ten drinks. No secret syrups. Everything weighed, timed, and poured in front of you.</p>
      </div>
      <div className="menu-grid">
        {items.map((it) => (
          <article key={it.idx} className={`card${it.wide ? ' card-wide' : ''}`}>
            <span className="card-index">{it.idx}</span>
            <h3>{it.name}</h3>
            <p>{it.desc}</p>
            <div className="card-row">
              <span className="price">{it.price}</span>
              <span className={`swatch ${it.sw}`} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
