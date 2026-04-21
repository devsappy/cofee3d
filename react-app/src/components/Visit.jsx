export default function Visit() {
  return (
    <section className="section visit" id="visit">
      <div className="section-head">
        <span className="eyebrow">03 / VISIT</span>
        <h2>Find the block.</h2>
      </div>
      <div className="visit-grid">
        <div className="visit-card">
          <h3>Address</h3>
          <p>34 Kiln Street<br />Eastside, 48201</p>
        </div>
        <div className="visit-card">
          <h3>Hours</h3>
          <p>Mon–Fri · 7:00 – 16:00<br />Sat · 8:00 – 15:00<br />Sun · closed</p>
        </div>
        <div className="visit-card">
          <h3>Phone</h3>
          <p>+1 (313) 555-0148<br />hey@blockandbrew.cafe</p>
        </div>
        <div className="visit-map" aria-hidden="true">
          <div className="map-grid" />
          <div className="map-pin"><span>34</span></div>
          <div className="map-road map-road-a" />
          <div className="map-road map-road-b" />
          <div className="map-block map-block-1" />
          <div className="map-block map-block-2" />
          <div className="map-block map-block-3" />
        </div>
      </div>
    </section>
  );
}
