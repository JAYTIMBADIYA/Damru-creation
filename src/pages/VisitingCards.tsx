import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Plus, Filter } from 'lucide-react';
import PageLayout from '../components/PageLayout';

interface Design {
  id: string;
  title: string;
  image: string;
  category: string;
  tags: string[];
}

const VisitingCards: React.FC = () => {
  const [designs] = useState<Design[]>([
    {
      id: '1',
      title: 'Modern Business Card',
      image: 'https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Professional',
      tags: ['Modern', 'Clean', 'Professional']
    },
    {
      id: '2',
      title: 'Creative Designer Card',
      image: 'https://images.pexels.com/photos/4968639/pexels-photo-4968639.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Creative',
      tags: ['Creative', 'Artistic', 'Unique']
    },
    {
      id: '3',
      title: 'Corporate Executive Card',
      image: 'https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Corporate',
      tags: ['Executive', 'Premium', 'Corporate']
    },
    {
      id: '4',
      title: 'Minimalist Card',
      image: 'https://images.pexels.com/photos/4968639/pexels-photo-4968639.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Minimal',
      tags: ['Minimal', 'Simple', 'Elegant']
    }
  ]);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'Professional', 'Creative', 'Corporate', 'Minimal'];

  const filteredDesigns = filterCategory === 'All' 
    ? designs 
    : designs.filter(design => design.category === filterCategory);

  return (
    <PageLayout title="Visiting Cards" subtitle="Professional business cards that make a lasting first impression">
      {/* Filter Bar */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <Filter className="h-5 w-5 text-yellow-400" />
          <span className="text-white font-medium">Filter by Style:</span>
        </div>
        <div className="flex flex-wrap gap-3">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilterCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                filterCategory === category
                  ? 'bg-yellow-400 text-black'
                  : 'bg-emerald-800/30 text-white hover:bg-yellow-400/20 hover:text-yellow-400'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Designs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDesigns.map((design, index) => (
          <motion.div
            key={design.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group bg-gradient-to-br from-emerald-800/20 to-slate-800/40 rounded-2xl overflow-hidden border border-emerald-700/30 hover:border-yellow-400/50 transition-all duration-500 hover-lift"
          >
            <div className="relative h-64 overflow-hidden">
              <img
                src={design.image}
                alt={design.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button
                  onClick={() => setSelectedImage(design.image)}
                  className="bg-yellow-400 text-black p-3 rounded-full hover:bg-yellow-500 transition-colors"
                >
                  <Eye className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                {design.title}
              </h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-yellow-400/20 text-yellow-400 px-3 py-1 rounded-full text-sm font-medium">
                  {design.category}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {design.tags.map(tag => (
                  <span
                    key={tag}
                    className="bg-emerald-800/30 text-emerald-300 px-2 py-1 rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Design Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center"
      >
        <button className="bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-black font-bold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-3 mx-auto">
          <Plus className="h-5 w-5" />
          Request Custom Business Card
        </button>
      </motion.div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-yellow-400 transition-colors z-10"
            onClick={() => setSelectedImage(null)}
          >
            <Eye className="h-8 w-8" />
          </button>
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={selectedImage}
            alt="Design preview"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </motion.div>
      )}
    </PageLayout>
  );
};

export default VisitingCards;