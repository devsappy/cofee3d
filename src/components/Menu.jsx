// The menu is rendered entirely as a 3D billboard in the scene
// (src/three/MenuBillboard.jsx). This component is just a scroll anchor
// so the nav link works and the camera has room to zoom in/out on the billboard.
export default function Menu() {
  return <section className="menu-anchor" id="menu" aria-hidden="true" />;
}