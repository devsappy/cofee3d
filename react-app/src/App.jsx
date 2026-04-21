import Scene from './three/Scene.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import Story from './components/Story.jsx';
import Visit from './components/Visit.jsx';
import Order from './components/Order.jsx';
import Footer from './components/Footer.jsx';
import ScrollHint from './components/ScrollHint.jsx';
import { ScrollProvider } from './hooks/useScroll.jsx';

export default function App() {
  return (
    <ScrollProvider>
      <Scene />
      <Nav />
      <main>
        <Hero />
        <Menu />
        <Story />
        <Visit />
        <Order />
      </main>
      <Footer />
      <ScrollHint />
    </ScrollProvider>
  );
}
