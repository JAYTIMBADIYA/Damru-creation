import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Upload, X, Image as ImageIcon, Tag, FileText } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

interface UploadedWork {
  id: string;
  title: string;
  category: string;
  description: string;
  images: string[];
  tags: string[];
  createdAt: Date;
}

const AdminButton: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    tags: '',
  });
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const categories = [
    'Poster',
    'Visiting Card',
    'Marriage Card',
    'Baby Saver Card',
    'Bill Book',
    'Bill Receipt',
    'Print Design',
  ];

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: true,
    onDrop: (acceptedFiles) => {
      setUploadedFiles([...uploadedFiles, ...acceptedFiles]);
      
      // Create previews
      acceptedFiles.forEach(file => {
        const reader = new FileReader();
        reader.onload = () => {
          setPreviews(prev => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }
  });

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check (replace with secure authentication)
    if (password === 'admin123') {
      setIsAuthenticated(true);
      setPassword('');
    } else {
      alert('Invalid password');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newWork: UploadedWork = {
      id: Date.now().toString(),
      title: formData.title,
      category: formData.category,
      description: formData.description,
      images: previews,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      createdAt: new Date(),
    };

    // Here you would save to your backend/database
    console.log('New work uploaded:', newWork);

    // Reset form
    setFormData({ title: '', category: '', description: '', tags: '' });
    setUploadedFiles([]);
    setPreviews([]);
    setIsModalOpen(false);
    setIsAuthenticated(false);

    // Show success animation
    alert('Work uploaded successfully!');
  };

  const removePreview = (index: number) => {
    const newPreviews = previews.filter((_, i) => i !== index);
    const newFiles = uploadedFiles.filter((_, i) => i !== index);
    setPreviews(newPreviews);
    setUploadedFiles(newFiles);
  };

  return (
    <>
      <motion.button
        onClick={() => setIsModalOpen(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.5, type: 'spring', stiffness: 200 }}
        whileHover={{ 
          scale: 1.1,
          boxShadow: '0 0 25px rgba(212, 175, 55, 0.5)'
        }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 right-6 z-50 w-16 h-16 bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 rounded-full flex items-center justify-center text-black shadow-lg transition-all duration-300"
        title="Add New Work (Admin Only)"
      >
        <Plus className="h-8 w-8" />
      </motion.button>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-slate-800 to-emerald-900 p-8 rounded-2xl border border-emerald-700/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-yellow-400">
                  {!isAuthenticated ? 'Admin Login' : 'Add New Work'}
                </h2>
                <button
                  onClick={() => {
                    setIsModalOpen(false);
                    setIsAuthenticated(false);
                    setPassword('');
                  }}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {!isAuthenticated ? (
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Admin Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-700/50 border border-emerald-700/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                      placeholder="Enter admin password"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold py-3 rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-all duration-300"
                  >
                    Login
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white font-medium mb-2">
                        Design Title *
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-700/50 border border-emerald-700/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="e.g., Premium Wedding Card"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-white font-medium mb-2">
                        Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-700/50 border border-emerald-700/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map(category => (
                          <option key={category} value={category}>{category}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">
                      Tags (comma-separated)
                    </label>
                    <div className="relative">
                      <Tag className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        value={formData.tags}
                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-emerald-700/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                        placeholder="e.g., Luxury, Minimal, Corporate"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">
                      Description
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={3}
                        className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-emerald-700/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
                        placeholder="Brief description of the design..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-white font-medium mb-2">
                      Upload Images *
                    </label>
                    <div
                      {...getRootProps()}
                      className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-300 ${
                        isDragActive
                          ? 'border-yellow-400 bg-yellow-400/10'
                          : 'border-emerald-700/30 hover:border-yellow-400/50 bg-slate-700/20'
                      }`}
                    >
                      <input {...getInputProps()} />
                      <Upload className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
                      <p className="text-white font-medium mb-2">
                        {isDragActive ? 'Drop images here...' : 'Drag & drop images or click to select'}
                      </p>
                      <p className="text-gray-400 text-sm">
                        Support: JPG, PNG, WebP (Max 5MB each)
                      </p>
                    </div>
                  </div>

                  {/* Image Previews */}
                  {previews.length > 0 && (
                    <div>
                      <label className="block text-white font-medium mb-2">
                        Image Previews
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {previews.map((preview, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={preview}
                              alt={`Preview ${index + 1}`}
                              className="w-full h-32 object-cover rounded-lg"
                            />
                            <button
                              type="button"
                              onClick={() => removePreview(index)}
                              className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsModalOpen(false);
                        setIsAuthenticated(false);
                      }}
                      className="flex-1 bg-gray-600 text-white font-bold py-3 rounded-lg hover:bg-gray-700 transition-all duration-300"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!formData.title || !formData.category || previews.length === 0}
                      className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold py-3 rounded-lg hover:from-yellow-500 hover:to-yellow-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <ImageIcon className="h-5 w-5" />
                      Upload Work
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdminButton;