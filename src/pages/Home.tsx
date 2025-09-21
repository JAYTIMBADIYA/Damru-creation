import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import About from '../components/About';
import Portfolio from '../components/Portfolio';
import ProjectsCounter from '../components/ProjectsCounter';
import Services from '../components/Services';
import InquiryForm from '../components/InquiryForm';
import Testimonials from '../components/Testimonials';
import WhatsNew from '../components/WhatsNew';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero />
      <About />
      <Portfolio />
      <ProjectsCounter />
      <Services />
      <WhatsNew />
      <Testimonials />
      <InquiryForm />
      <Footer />
    </motion.div>
  );
};

export default Home;