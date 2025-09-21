import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Users, Clock, Trophy } from 'lucide-react';

const ProjectsCounter: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    years: 0,
    awards: 0,
  });

  const targetValues = {
    projects: 500,
    clients: 250,
    years: 5,
    awards: 15,
  };

  useEffect(() => {
    if (inView) {
      const animateCounters = () => {
        const duration = 2000;
        const steps = 60;
        const stepDuration = duration / steps;

        let currentStep = 0;
        const timer = setInterval(() => {
          currentStep++;
          const progress = currentStep / steps;

          setCounters({
            projects: Math.floor(targetValues.projects * progress),
            clients: Math.floor(targetValues.clients * progress),
            years: Math.floor(targetValues.years * progress),
            awards: Math.floor(targetValues.awards * progress),
          });

          if (currentStep >= steps) {
            clearInterval(timer);
            setCounters(targetValues);
          }
        }, stepDuration);
      };

      animateCounters();
    }
  }, [inView]);

  const stats = [
    {
      icon: Briefcase,
      value: counters.projects,
      label: 'Projects Completed',
      suffix: '+',
    },
    {
      icon: Users,
      value: counters.clients,
      label: 'Happy Clients',
      suffix: '+',
    },
    {
      icon: Clock,
      value: counters.years,
      label: 'Years Experience',
      suffix: '',
    },
    {
      icon: Trophy,
      value: counters.awards,
      label: 'Awards Won',
      suffix: '+',
    },
  ];

  return (
    <section className="py-20 bg-emerald-900/30">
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
              Our
            </span>{' '}
            <span className="text-white">Achievements</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Numbers that reflect our commitment to excellence and client satisfaction
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="text-center p-8 bg-gradient-to-br from-yellow-400/10 to-yellow-600/5 rounded-2xl border border-yellow-400/20 hover-lift"
            >
              <stat.icon className="h-16 w-16 text-yellow-400 mx-auto mb-6" />
              <motion.div
                className="text-5xl md:text-6xl font-bold text-white mb-4"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
              >
                {stat.value}{stat.suffix}
              </motion.div>
              <p className="text-lg text-gray-300 font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsCounter;