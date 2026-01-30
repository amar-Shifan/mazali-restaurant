import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const [ref, isVisible] = useScrollAnimation();

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Food Critic',
      comment:
        'Mazali Restaurant exceeded all expectations. The attention to detail in every dish, the impeccable service, and the elegant ambiance create an unforgettable dining experience.',
      rating: 5,
    },
    {
      name: 'James Anderson',
      role: 'Business Executive',
      comment:
        'I have been a regular patron for years, and Mazali never disappoints. The quality is consistently exceptional, and the staff treats you like family. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Emily Roberts',
      role: 'Travel Blogger',
      comment:
        'One of the finest dining experiences I have had. The signature dishes are phenomenal, and the wine selection is superb. A true gem in the city.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold text-sm font-medium tracking-widest uppercase">
            Guest Experiences
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive mt-4 mb-6">
            What Our Guests Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Read about the memorable experiences our valued guests have shared
            with us
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white p-8 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
              }}
            >
              <div className="mb-6">
                <Quote className="text-gold opacity-30" size={48} />
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-gold fill-gold"
                  />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed mb-6 italic">
                {testimonial.comment}
              </p>

              <div className="border-t border-gray-200 pt-4">
                <h4 className="font-semibold text-olive text-lg">
                  {testimonial.name}
                </h4>
                <p className="text-gray-500 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
