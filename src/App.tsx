import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import SpecialDishes from './components/SpecialDishes';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Menu />
      <SpecialDishes />
      <Gallery />
      <Testimonials />
      <Contact />
    </div>
  );
}

export default App;
