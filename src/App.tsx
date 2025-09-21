import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Posters from './pages/Posters';
import VisitingCards from './pages/VisitingCards';
import MarriageCards from './pages/MarriageCards';
import BabySaverCards from './pages/BabySaverCards';
import BillBooks from './pages/BillBooks';
import Contact from './pages/Contact';
import WhatsAppButton from './components/WhatsAppButton';
import AdminButton from './components/AdminButton';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-800 text-white">
        <Navbar />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/posters" element={<Posters />} />
            <Route path="/visiting-cards" element={<VisitingCards />} />
            <Route path="/marriage-cards" element={<MarriageCards />} />
            <Route path="/baby-saver-cards" element={<BabySaverCards />} />
            <Route path="/bill-books" element={<BillBooks />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
        <WhatsAppButton />
        <AdminButton />
      </div>
    </Router>
  );
}

export default App;