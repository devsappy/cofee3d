export default function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#top">
        <span className="brand-mark" />
        <span>BLOCK &amp; BREW</span>
      </a>
      <nav className="nav-links">
        <a href="#menu">Menu</a>
        <a href="#story">Story</a>
        <a href="#visit">Visit</a>
        <a className="nav-cta" href="#order">Order</a>
      </nav>
    </header>
  );
}
