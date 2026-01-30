import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Star } from 'lucide-react';

const SpecialDishes = () => {
  const [ref, isVisible] = useScrollAnimation();

  const specialDishes = [
    {
      name: 'Signature Wagyu Beef',
      description:
        'Premium Japanese A5 Wagyu beef, perfectly grilled and served with seasonal vegetables, truffle mashed potatoes, and our signature demi-glace',
      price: '$85',
      image:
        'https://images.pexels.com/photos/1268551/pexels-photo-1268551.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Mediterranean Sea Bass',
      description:
        'Whole sea bass baked in sea salt crust with herbs, served with roasted vegetables and lemon butter sauce',
      price: '$52',
      image:
        'https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Black Truffle Pasta',
      description:
        'Handmade pasta with fresh black truffle shavings, porcini mushrooms, and aged parmesan in a light cream sauce',
      price: '$42',
      image:
        'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-olive bg-opacity-5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold text-sm font-medium tracking-widest uppercase">
            Chef's Selection
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive mt-4 mb-6">
            Signature Dishes
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Masterfully crafted dishes that showcase our chef's expertise and
            passion for culinary excellence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {specialDishes.map((dish, index) => (
            <div
              key={index}
              className={`group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-gold text-white px-3 py-1 rounded-full flex items-center gap-1">
                  <Star size={14} fill="currentColor" />
                  <span className="text-sm font-medium">Chef's Pick</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black from-0% via-transparent to-transparent opacity-60"></div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-2xl font-serif font-bold text-olive">
                    {dish.name}
                  </h3>
                  <span className="text-gold font-bold text-xl">
                    {dish.price}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialDishes;
