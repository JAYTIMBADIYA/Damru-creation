import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Users, Lightbulb, Target } from 'lucide-react';

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Every design meets the highest standards of creativity and professionalism.',
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'We work closely with you to bring your vision to life.',
    },
    {
      icon: Lightbulb,
      title: 'Creative Innovation',
      description: 'Cutting-edge designs that stand out in the market.',
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Results-driven approach to achieve your business objectives.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              About
            </span>{' '}
            <span className="text-white">Our Studio</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            DAMARU CREATION is a premier graphic design studio dedicated to transforming your ideas into 
            compelling visual stories. With years of experience and a passion for excellence, we deliver 
            designs that not only look stunning but also drive results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-gradient-to-br from-emerald-800/30 to-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-emerald-700/30 hover-lift hover:border-yellow-400/30 transition-all duration-300"
            >
              <feature.icon className="h-12 w-12 text-yellow-400 mb-6 mx-auto" />
              <h3 className="text-xl font-bold text-white mb-4 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-300 text-center leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 p-8 rounded-2xl border border-yellow-400/20">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">Our Mission</h3>
            <p className="text-lg text-white max-w-4xl mx-auto leading-relaxed">
              To empower businesses and individuals with exceptional graphic design solutions that communicate 
              their message effectively, build their brand identity, and drive success in today's competitive market.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;