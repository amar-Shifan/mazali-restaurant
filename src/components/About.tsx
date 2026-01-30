import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Award, Heart, Users } from 'lucide-react';

const About = () => {
  const [ref, isVisible] = useScrollAnimation();

  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Only the finest ingredients sourced from trusted suppliers',
    },
    {
      icon: Heart,
      title: 'Passionate Craft',
      description: 'Every dish is prepared with love and attention to detail',
    },
    {
      icon: Users,
      title: 'Memorable Experience',
      description: 'Creating lasting memories through exceptional hospitality',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-12 md:gap-16 items-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div>
            <span className="text-gold text-sm font-medium tracking-widest uppercase">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive mt-4 mb-6">
              Welcome to Mazali
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Founded with a passion for culinary excellence, Mazali Restaurant
              has been serving discerning guests since its inception. Our
              commitment to quality, authenticity, and innovation has made us a
              beloved destination for those seeking an extraordinary dining
              experience.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              We believe that great food is not just about taste, but about the
              entire experience. From the moment you step through our doors, we
              strive to create an atmosphere of warmth, elegance, and genuine
              hospitality that makes every visit memorable.
            </p>

            <div className="grid grid-cols-1 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex gap-4 items-start"
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="w-12 h-12 rounded-full bg-olive bg-opacity-10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="text-olive" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-olive mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[500px] md:h-[600px] rounded-lg overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Restaurant Interior"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-olive from-0% via-transparent to-transparent opacity-30"></div>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-lg shadow-xl max-w-xs">
              <div className="text-5xl font-serif font-bold text-olive mb-2">
                15+
              </div>
              <p className="text-gray-600">Years of Culinary Excellence</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
