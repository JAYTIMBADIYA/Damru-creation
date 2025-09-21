import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import InquiryForm from '../components/InquiryForm';

const Contact: React.FC = () => {
  return (
    <PageLayout 
      title="Contact Us" 
      subtitle="Get in touch with us to discuss your design requirements and bring your vision to life"
    >
      {/* Contact Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-emerald-800/20 to-slate-800/40 p-6 rounded-2xl border border-emerald-700/30 hover-lift text-center"
        >
          <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="h-8 w-8 text-yellow-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Visit Our Studio</h3>
          <p className="text-gray-300 text-sm">
            123 Design Street<br />
            Creative City, State<br />
            PIN - 123456
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-gradient-to-br from-emerald-800/20 to-slate-800/40 p-6 rounded-2xl border border-emerald-700/30 hover-lift text-center"
        >
          <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="h-8 w-8 text-yellow-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Call Us</h3>
          <p className="text-gray-300 text-sm">
            +91 98765 43210<br />
            +91 87654 32109<br />
            24/7 Support Available
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-emerald-800/20 to-slate-800/40 p-6 rounded-2xl border border-emerald-700/30 hover-lift text-center"
        >
          <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="h-8 w-8 text-yellow-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Email Us</h3>
          <p className="text-gray-300 text-sm">
            hello@damarucreation.com<br />
            info@damarucreation.com<br />
            Quick Response Guaranteed
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-br from-emerald-800/20 to-slate-800/40 p-6 rounded-2xl border border-emerald-700/30 hover-lift text-center"
        >
          <div className="w-16 h-16 bg-yellow-400/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="h-8 w-8 text-yellow-400" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Business Hours</h3>
          <p className="text-gray-300 text-sm">
            Mon - Sat: 9:00 AM - 7:00 PM<br />
            Sunday: 10:00 AM - 5:00 PM<br />
            Emergency: 24/7
          </p>
        </motion.div>
      </div>

      {/* Map Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mb-16"
      >
        <h2 className="text-3xl font-bold text-center mb-8">
          <span className="text-white">Find</span>{' '}
          <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
            Our Location
          </span>
        </h2>
        <div className="bg-gradient-to-br from-emerald-800/20 to-slate-800/40 p-4 rounded-2xl border border-emerald-700/30 overflow-hidden">
          <div className="w-full h-96 bg-slate-700/50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Interactive Map</h3>
              <p className="text-gray-300">Google Maps integration coming soon</p>
              <p className="text-sm text-gray-400 mt-2">
                For now, search "DAMARU CREATION, Design Street" on Google Maps
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Contact Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mb-16"
      >
        <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/5 p-8 rounded-2xl border border-yellow-400/20 text-center">
          <Send className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-yellow-400 mb-4">Quick Response Guarantee</h3>
          <p className="text-lg text-white mb-6 max-w-3xl mx-auto">
            We understand that time is crucial for your projects. That's why we guarantee a response 
            within 2 hours during business hours and within 24 hours on weekends.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div>
              <h4 className="text-lg font-bold text-white mb-2">🚀 Fast Quotes</h4>
              <p className="text-gray-300 text-sm">Get pricing within 2 hours</p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-2">📞 Direct Line</h4>
              <p className="text-gray-300 text-sm">Speak directly with designers</p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-2">💬 WhatsApp Ready</h4>
              <p className="text-gray-300 text-sm">Instant messaging support</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Contact Form Section */}
      <div className="bg-slate-900/50 -mx-4 px-4 py-16 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 rounded-2xl">
        <InquiryForm />
      </div>
    </PageLayout>
  );
};

export default Contact;