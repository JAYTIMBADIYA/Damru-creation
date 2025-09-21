import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Plus, Filter, FileText, Receipt } from 'lucide-react';
import PageLayout from '../components/PageLayout';

interface Design {
  id: string;
  title: string;
  image: string;
  category: string;
  tags: string[];
}

const BillBooks: React.FC = () => {
  const [designs] = useState<Design[]>([
    {
      id: '1',
      title: 'Professional Bill Book',
      image: 'https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Bill Book',
      tags: ['Professional', 'Multi-copy', 'Branded']
    },
    {
      id: '2',
      title: 'Receipt Design Template',
      image: 'https://images.pexels.com/photos/4386405/pexels-photo-4386405.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Receipt',
      tags: ['Receipt', 'Template', 'Custom']
    },
    {
      id: '3',
      title: 'Invoice Book Design',
      image: 'https://images.pexels.com/photos/6694543/pexels-photo-6694543.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Invoice',
      tags: ['Invoice', 'Business', 'Formal']
    },
    {
      id: '4',
      title: 'Cash Memo Format',
      image: 'https://images.pexels.com/photos/4386405/pexels-photo-4386405.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Cash Memo',
      tags: ['Cash Memo', 'Retail', 'Quick']
    }
  ]);

  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('All');

  const categories = ['All', 'Bill Book', 'Receipt', 'Invoice', 'Cash Memo'];

  const filteredDesigns = filterCategory === 'All' 
    ? designs 
    : designs.filter(design => design.category === filterCategory);

  return (
    <PageLayout 
      title="Bill Books & Receipts" 
      subtitle="Professional billing solutions and receipt designs for your business needs"
    >
      {/* Special Header for Bill Books */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <FileText className="h-12 w-12 text-green-400" />
          <span className="text-3xl">📋</span>
          <Receipt className="h-12 w-12 text-blue-400" />
        </div>
        <p className="text-lg text-green-200 max-w-2xl mx-auto">
          Streamline your business operations with professional bill books and receipt designs
        </p>
      </motion.div>

      {/* Filter Bar */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <Filter className="h-5 w-5 text-yellow-400" />
          <span className="text-white font-medium">Filter by Type:</span>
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
            className="group bg-gradient-to-br from-green-900/20 to-slate-800/40 rounded-2xl overflow-hidden border border-green-700/30 hover:border-yellow-400/50 transition-all duration-500 hover-lift"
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
              {/* Special document overlay */}
              <div className="absolute top-4 right-4">
                <FileText className="h-6 w-6 text-green-400 opacity-70" />
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors">
                {design.title}
              </h3>
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-green-400/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                  {design.category}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {design.tags.map(tag => (
                  <span
                    key={tag}
                    className="bg-green-800/30 text-green-300 px-2 py-1 rounded text-xs"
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
        className="mt-16 bg-gradient-to-r from-green-900/20 to-blue-900/20 p-8 rounded-2xl border border-green-700/30"
      >
        <h3 className="text-2xl font-bold text-yellow-400 mb-6 text-center">
          Why Choose Our Billing Solutions?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🏢</span>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Brand Integration</h4>
            <p className="text-gray-300">Your logo and branding perfectly integrated into every design</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📋</span>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Multiple Formats</h4>
            <p className="text-gray-300">Bill books, receipts, invoices, and cash memos available</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h4 className="text-lg font-bold text-white mb-2">Quick Production</h4>
            <p className="text-gray-300">Fast printing and delivery for your business needs</p>
          </div>
        </div>
      </motion.div>

      {/* Business Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <div className="bg-gradient-to-br from-slate-800/50 to-green-800/20 p-6 rounded-xl border border-green-700/30">
          <h4 className="text-xl font-bold text-green-400 mb-4">Bill Books Include:</h4>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Multiple carbon copies (2-5 copies)
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Sequential numbering
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Company branding and logo
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full"></span>
              Tax compliance ready
            </li>
          </ul>
        </div>

        <div className="bg-gradient-to-br from-slate-800/50 to-blue-800/20 p-6 rounded-xl border border-blue-700/30">
          <h4 className="text-xl font-bold text-blue-400 mb-4">Receipt Options:</h4>
          <ul className="space-y-2 text-gray-300">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              Custom size and format
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              Thermal and regular printing
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              Perforated edges
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
              Professional layout design
            </li>
          </ul>
        </div>
      </motion.div>

      {/* Add Design Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-center"
      >
        <button className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg flex items-center gap-3 mx-auto">
          <Receipt className="h-5 w-5" />
          Design Custom Bill Books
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

export default BillBooks;