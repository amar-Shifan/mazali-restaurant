import { ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center bg-gradient-to-br from-olive via-olive-dark to-olive overflow-hidden"
    >
      <div className="absolute inset-0 bg-black opacity-20"></div>

      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center mix-blend-overlay opacity-30"></div>

      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 rounded-full bg-white bg-opacity-10 backdrop-blur-sm flex items-center justify-center border-2 border-white border-opacity-30">
            <span className="text-5xl font-serif font-bold">M</span>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 animate-fade-in">
          Mazali Restaurant
        </h1>

        <p className="text-xl md:text-2xl mb-4 text-cream font-light tracking-wide">
          Where Elegance Meets Exceptional Taste
        </p>

        <p className="text-lg md:text-xl mb-12 text-white text-opacity-90 max-w-2xl mx-auto">
          Experience culinary artistry in an atmosphere of refined sophistication
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollToSection('#menu')}
            className="bg-white text-olive px-8 py-4 rounded-full font-medium hover:bg-cream transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            View Menu
          </button>
          <button
            onClick={() => scrollToSection('#contact')}
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-olive transition-all duration-300 hover:scale-105"
          >
            Book a Table
          </button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce cursor-pointer hover:text-gold transition-colors"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  );
};

export default Hero;
