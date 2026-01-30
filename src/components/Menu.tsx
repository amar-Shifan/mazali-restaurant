import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Menu = () => {
  const [ref, isVisible] = useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('Starters');

  const categories = ['Starters', 'Main Course', 'Desserts', 'Beverages'];

  const menuItems = {
    Starters: [
      {
        name: 'Truffle Mushroom Soup',
        description: 'Creamy wild mushroom soup with truffle oil and herbs',
        price: '$14',
      },
      {
        name: 'Seared Scallops',
        description: 'Pan-seared scallops with cauliflower purée and caviar',
        price: '$18',
      },
      {
        name: 'Caprese Salad',
        description: 'Fresh mozzarella, heirloom tomatoes, basil, balsamic glaze',
        price: '$12',
      },
      {
        name: 'Tuna Tartare',
        description: 'Fresh tuna with avocado, sesame, and citrus dressing',
        price: '$16',
      },
    ],
    'Main Course': [
      {
        name: 'Grilled Ribeye Steak',
        description: 'Prime ribeye with roasted vegetables and red wine jus',
        price: '$42',
      },
      {
        name: 'Pan-Seared Salmon',
        description: 'Atlantic salmon with lemon butter sauce and asparagus',
        price: '$34',
      },
      {
        name: 'Herb-Crusted Lamb Rack',
        description: 'Tender lamb rack with rosemary, mint sauce, and potatoes',
        price: '$38',
      },
      {
        name: 'Wild Mushroom Risotto',
        description: 'Creamy arborio rice with seasonal mushrooms and parmesan',
        price: '$28',
      },
    ],
    Desserts: [
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with molten center and vanilla ice cream',
        price: '$12',
      },
      {
        name: 'Crème Brûlée',
        description: 'Classic French custard with caramelized sugar top',
        price: '$10',
      },
      {
        name: 'Tiramisu',
        description: 'Traditional Italian dessert with espresso and mascarpone',
        price: '$11',
      },
      {
        name: 'Berry Panna Cotta',
        description: 'Silky vanilla panna cotta with fresh mixed berries',
        price: '$10',
      },
    ],
    Beverages: [
      {
        name: 'Signature Cocktails',
        description: 'Handcrafted cocktails by our expert mixologists',
        price: '$14',
      },
      {
        name: 'Premium Wine Selection',
        description: 'Curated collection of fine wines from around the world',
        price: '$12-65',
      },
      {
        name: 'Artisan Coffee',
        description: 'Freshly brewed espresso, cappuccino, and specialty coffees',
        price: '$5',
      },
      {
        name: 'Fresh Juices',
        description: 'Freshly squeezed seasonal fruit juices',
        price: '$6',
      },
    ],
  };

  return (
    <section id="menu" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold text-sm font-medium tracking-widest uppercase">
            Culinary Delights
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive mt-4 mb-6">
            Our Menu
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our carefully curated selection of dishes, each prepared
            with the finest ingredients and utmost care
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-olive text-white shadow-lg scale-105'
                  : 'bg-cream text-gray-700 hover:bg-olive hover:bg-opacity-10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {menuItems[activeCategory as keyof typeof menuItems].map(
            (item, index) => (
              <div
                key={index}
                className={`bg-cream p-6 rounded-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${
                  isVisible
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-olive">
                    {item.name}
                  </h3>
                  <span className="text-gold font-semibold text-lg">
                    {item.price}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
};

export default Menu;
