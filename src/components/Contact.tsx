import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  const [ref, isVisible] = useScrollAnimation();

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Location',
      content: '123 Gourmet Avenue, Culinary District, New York, NY 10001',
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '+1 (555) 123-4567',
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'reservations@mazali.com',
    },
    {
      icon: Clock,
      title: 'Hours',
      content: 'Mon-Thu: 5PM-10PM | Fri-Sat: 5PM-11PM | Sun: 4PM-9PM',
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <span className="text-gold text-sm font-medium tracking-widest uppercase">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive mt-4 mb-6">
            Contact & Location
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We look forward to welcoming you. Reserve your table or reach out
            with any inquiries
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex gap-4 items-start p-6 bg-cream rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-olive bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <info.icon className="text-olive" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-olive mb-2">
                    {info.title}
                  </h3>
                  <p className="text-gray-600">{info.content}</p>
                </div>
              </div>
            ))}

            <div className="bg-olive text-white p-8 rounded-lg mt-8">
              <h3 className="text-2xl font-serif font-bold mb-4">
                Reserve Your Table
              </h3>
              <p className="mb-6 text-cream">
                Experience exceptional dining at Mazali. Book your reservation
                today and let us create a memorable evening for you.
              </p>
              <button className="bg-white text-olive px-8 py-3 rounded-full font-medium hover:bg-cream transition-all duration-300 hover:scale-105">
                Book Now
              </button>
            </div>
          </div>

          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative h-[600px] rounded-lg overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-olive to-olive-dark flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <MapPin size={64} className="mx-auto mb-4 text-gold" />
                  <h3 className="text-3xl font-serif font-bold mb-4">
                    Visit Us
                  </h3>
                  <p className="text-cream text-lg">
                    Located in the heart of the culinary district
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-20 border-t border-gray-200 pt-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-olive text-white flex items-center justify-center">
                <span className="text-2xl font-serif font-bold">M</span>
              </div>
              <span className="text-2xl font-serif font-bold text-olive">
                Mazali
              </span>
            </div>

            <p className="text-gray-600 text-center">
              © 2024 Mazali Restaurant. All rights reserved.
            </p>

            <div className="flex gap-6">
              <a
                href="#"
                className="text-gray-600 hover:text-olive transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-600 hover:text-olive transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
