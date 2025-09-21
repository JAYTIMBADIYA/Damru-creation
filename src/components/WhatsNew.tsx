import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Badge, Calendar, Eye } from 'lucide-react';

interface NewWork {
  id: string;
  title: string;
  category: string;
  image: string;
  date: string;
  description: string;
  isNew: boolean;
}

const WhatsNew: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [newWorks] = useState<NewWork[]>([
    {
      id: '1',
      title: 'Premium Wedding Invitation',
      category: 'Marriage Cards',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2024-01-15',
      description: 'Elegant wedding invitation with gold foil finishing',
      isNew: true,
    },
    {
      id: '2',
      title: 'Modern Business Card',
      category: 'Visiting Cards',
      image: 'https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2024-01-12',
      description: 'Minimalist design with premium matt finish',
      isNew: true,
    },
    {
      id: '3',
      title: 'Event Poster Design',
      category: 'Posters',
      image: 'https://images.pexels.com/photos/3568520/pexels-photo-3568520.jpeg?auto=compress&cs=tinysrgb&w=600',
      date: '2024-01-10',
      description: 'Vibrant poster for music festival',
      isNew: true,
    },
  ]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-900/30 to-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Badge className="h-12 w-12 text-yellow-400" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              What's
            </span>{' '}
            <span className="text-white">New</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover our latest design creations and recent project highlights
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newWorks.map((work, index) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              className="group relative bg-gradient-to-br from-slate-800/40 to-emerald-800/20 rounded-2xl overflow-hidden border border-emerald-700/30 hover:border-yellow-400/50 transition-all duration-500 hover-lift"
            >
              {/* New Badge */}
              {work.isNew && (
                <div className="absolute top-4 left-4 z-20">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.2 + 0.5 }}
                    className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-glow"
                  >
                    NEW
                  </motion.div>
                </div>
              )}

              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Eye className="h-12 w-12 text-yellow-400" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="h-4 w-4 text-yellow-400" />
                  <span className="text-sm text-gray-300">
                    {formatDate(work.date)}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors duration-300">
                  {work.title}
                </h3>
                
                <div className="inline-block bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-medium mb-4">
                  {work.category}
                </div>
                
                <p className="text-gray-300 leading-relaxed">
                  {work.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg">
            View All Recent Works
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default WhatsNew;