import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Image, 
  CreditCard, 
  Heart, 
  Baby, 
  FileText, 
  Printer,
  Palette,
  Sparkles 
} from 'lucide-react';

const Services: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const services = [
    {
      icon: Image,
      title: 'Poster Design',
      description: 'Eye-catching posters for events, promotions, and marketing campaigns',
      features: ['Event Posters', 'Marketing Materials', 'Custom Illustrations']
    },
    {
      icon: CreditCard,
      title: 'Visiting Cards',
      description: 'Professional business cards that make a lasting first impression',
      features: ['Premium Quality', 'Custom Designs', 'Various Finishes']
    },
    {
      icon: Heart,
      title: 'Marriage Cards',
      description: 'Beautiful wedding invitations that capture your special moment',
      features: ['Traditional Designs', 'Modern Styles', 'Custom Themes']
    },
    {
      icon: Baby,
      title: 'Baby Saver Cards',
      description: 'Adorable birth announcements and baby milestone cards',
      features: ['Birth Announcements', 'Milestone Cards', 'Photo Cards']
    },
    {
      icon: FileText,
      title: 'Bill Books',
      description: 'Professional billing solutions for your business needs',
      features: ['Custom Formats', 'Brand Integration', 'Multiple Copies']
    },
    {
      icon: Printer,
      title: 'Print Design',
      description: 'Complete print design solutions for all your requirements',
      features: ['Brochures', 'Flyers', 'Catalogs']
    }
  ];

  return (
    <section className="py-20 bg-slate-900/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Palette className="h-12 w-12 text-yellow-400" />
            <Sparkles className="h-8 w-8 text-yellow-400" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Our</span>{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive graphic design solutions tailored to meet all your creative needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group bg-gradient-to-br from-emerald-800/20 to-slate-800/40 p-8 rounded-2xl backdrop-blur-sm border border-emerald-700/30 hover:border-yellow-400/50 transition-all duration-500 hover-lift"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-full mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-10 w-10 text-yellow-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="border-t border-emerald-700/30 pt-6">
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-6 bg-gradient-to-r from-yellow-400/20 to-yellow-600/20 hover:from-yellow-400 hover:to-yellow-600 text-yellow-400 hover:text-black font-bold py-3 px-6 rounded-lg border border-yellow-400/30 hover:border-yellow-400 transition-all duration-300"
              >
                Learn More
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;