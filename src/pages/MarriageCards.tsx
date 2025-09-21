import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Plus, Filter, Heart } from 'lucide-react';
import PageLayout from '../components/PageLayout';

interface Design {
  id: string;
  title: string;
  image: string;
  category: string;
  tags: string[];
}

const MarriageCards: React.FC = () => {
  const [designs] = useState<Design[]>([
    {
      id: '1',
      title: 'Royal Wedding Invitation',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Traditional',
      tags: ['Royal', 'Elegant', 'Gold Foil']
    },
    {
      id: '2',
      title: 'Modern Floral Design',
      image: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Modern',
      tags: ['Floral', 'Contemporary', 'Romantic']
    },
    {
      id: '3',
      title: 'Vintage Style Card',
      image: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Vintage',
      tags: ['Vintage', 'Classic', 'Timeless']
    },
    {
      id: '4',
      title: 'Minimalist Elegance',
      image: 'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Minimal',
      tags: ['Minimal', 'Clean', 'Sophisticated']
    }
  ]);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'Traditional', 'Modern', 'Vintage', 'Minimal'];

  const filteredDesigns = filterCategory === 'All' 
    ? designs 
    : designs.filter(design => design.category === filterCategory);

  return (
    <PageLayout 
      title="Marriage Cards" 
      subtitle="Beautiful wedding invitations that capture your special moment with elegance and style"
    >
      {/* Special Header for Marriage Cards */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <Heart className="h-12 w-12 text-pink-400" />
          <span className="text-3xl">💕</span>
          <Heart className="h-12 w-12 text-pink-400" />
        </div>
        <p className="text-lg text-pink-200 max-w-2xl mx-auto">
          Make your special day even more memorable with our exquisite wedding invitation designs
        </p>
      </motion.div>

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
            className="group bg-gradient-to-br from-pink-900/20 to-slate-800/40 rounded-2xl overflow-hidden border border-pink-700/30 hover:border-yellow-400/50 transition-all duration-500 hover-lift"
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
              {/* Special heart overlay for marriage cards */}
              <div className="absolute top-4 right-4">
                <Heart className="h-6 w-6 text-pink-400 opacity-70" />
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                {design.title}
              </h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-pink-400/20 text-pink-400 px-3 py-1 rounded-full text-sm font-medium">
                  {design.category}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {design.tags.map(tag => (
                  <span
                    key={tag}
                    className="bg-pink-800/30 text-pink-300 px-2 py-1 rounded text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Special Features Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-16 bg-gradient-to-r from-pink-900/20 to-purple-900/20 p-8 rounded-2xl border border-pink-700/30"
      >
        <h3 className="text-2xl font-bold text-yellow-400 mb-6 text-center">
          Why Choose Our Wedding Invitations?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-pink-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✨</span>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Premium Materials</h4>
            <p className="text-gray-300">High-quality cardstock with gold foil and embossing options</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-pink-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎨</span>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Custom Design</h4>
            <p className="text-gray-300">Personalized designs that reflect your unique love story</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-pink-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Fast Delivery</h4>
            <p className="text-gray-300">Quick turnaround time without compromising on quality</p>
          </div>
        </div>
      </motion.div>

      {/* Add Design Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center"
      >
        <button className="bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-3 mx-auto">
          <Heart className="h-5 w-5" />
          Design Your Wedding Invitation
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

export default MarriageCards;