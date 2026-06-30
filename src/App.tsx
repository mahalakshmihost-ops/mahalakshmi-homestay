import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, Camera, MapPin, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Pages
import Home from './pages/Home';
import Homestay from './pages/Homestay';
import Boating from './pages/Boating';
import Cars from './pages/Cars';
import Food from './pages/Food';
import Gallery from './pages/Gallery';
import Booking from './pages/Booking';
import Contact from './pages/Contact';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Homestay', path: '/homestay' },
    { name: 'Boating', path: '/boating' },
    { name: 'Rental Cars', path: '/cars' },
    { name: 'Coastal Food', path: '/food' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <Router basename='/'>
      <div className='min-h-screen relative'>
        {/* Navigation */}
        <nav className='fixed w-full z-50 glass-nav'>
          <div className='max-w-7xl mx-auto px-6 h-24 flex justify-between items-center'>
            <Link to='/' className='flex items-center gap-3 group text-left'>
              <div className='w-12 h-12 bg-brand-blue rounded-xl flex items-center justify-center text-white font-black text-2xl group-hover:rotate-6 transition-transform shadow-lg shrink-0'>M</div>
              <div className='text-left'>
                <h1 className='text-xl font-black text-brand-dark tracking-widest uppercase leading-none'>Mahalakshmi</h1>
                <span className='text-[10px] font-bold text-brand-blue uppercase tracking-[0.4em] block mt-1'>Homestay</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className='hidden lg:flex items-center gap-10'>
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className='text-xs font-black text-brand-dark hover:text-brand-blue uppercase tracking-widest transition-colors'
                >
                  {link.name}
                </Link>
              ))}
              <Link to='/booking' className='btn-primary text-xs py-3 px-8'>Book Now</Link>
            </div>

            {/* Mobile Menu Button */}
            <button className='lg:hidden p-2 text-brand-dark' onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={32}/> : <Menu size={32}/>}
            </button>
          </div>

          {/* Mobile Nav */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className='lg:hidden bg-white border-t border-gray-100 overflow-hidden shadow-2xl'
              >
                <div className='flex flex-col p-8 gap-6 text-left'>
                  {navLinks.map((link) => (
                    <Link 
                      key={link.name} 
                      to={link.path} 
                      onClick={() => setIsMenuOpen(false)}
                      className='text-lg font-black text-brand-dark uppercase tracking-widest'
                    >
                      {link.name}
                    </Link>
                  ))}
                  <Link to='/booking' onClick={() => setIsMenuOpen(false)} className='btn-primary text-center py-5'>Book Now</Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <main>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/homestay' element={<Homestay />} />
            <Route path='/boating' element={<Boating />} />
            <Route path='/cars' element={<Cars />} />
            <Route path='/food' element={<Food />} />
            <Route path='/gallery' element={<Gallery />} />
            <Route path='/booking' element={<Booking />} />
            <Route path='/contact' element={<Contact />} />
          </Routes>
        </main>

        {/* Floating WhatsApp */}
        <a 
          href='https://wa.me/918431232860' 
          target='_blank' 
          className='floating-whatsapp flex items-center justify-center'
        >
          <MessageCircle size={32} />
        </a>

        {/* Footer */}
        <footer className='bg-brand-dark text-white py-20 px-6 text-left'>
          <div className='max-w-7xl mx-auto grid md:grid-cols-4 gap-16'>
            <div className='space-y-6'>
              <h2 className='text-3xl font-black italic'>Mahalakshmi</h2>
              <p className='text-gray-400 leading-relaxed font-medium'>Your sanctuary by the backwaters. Experience authentic hospitality and coastal bliss.</p>
              <div className='flex gap-4'>
                <a href='https://www.instagram.com/mahalakshmi_homestay/' target='_blank' className='w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-blue transition-colors'><Camera size={20}/></a>
                <a href='https://wa.me/918431232860' target='_blank' className='w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#25D366] transition-colors'><MessageCircle size={20}/></a>
              </div>
            </div>
            
            <div className='space-y-6'>
              <h4 className='text-xs font-black uppercase tracking-[0.4em] text-brand-teal'>Quick Links</h4>
              <ul className='space-y-4 font-bold text-sm'>
                {navLinks.map(link => <li key={link.name}><Link to={link.path} className='hover:text-brand-teal transition-colors'>{link.name}</Link></li>)}
              </ul>
            </div>

            <div className='space-y-6'>
              <h4 className='text-xs font-black uppercase tracking-[0.4em] text-brand-teal'>Contact Us</h4>
              <ul className='space-y-6'>
                <li className='flex items-center gap-4 group cursor-pointer'>
                  <div className='w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-blue transition-colors'><Phone size={18}/></div>
                  <div><p className='text-[10px] text-gray-500 font-black uppercase tracking-widest'>Call Now</p><p className='font-black tracking-widest'>+91 8431232860</p></div>
                </li>
                <li className='flex items-center gap-4 group cursor-pointer'>
                  <div className='w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-brand-blue transition-colors'><MapPin size={18}/></div>
                  <div><p className='text-[10px] text-gray-500 font-black uppercase tracking-widest'>Location</p><p className='font-black tracking-widest'>Honnavar, Karnataka</p></div>
                </li>
              </ul>
            </div>

            <div className='space-y-6'>
              <h4 className='text-xs font-black uppercase tracking-[0.4em] text-brand-teal'>Our Location</h4>
              <div className='w-full h-48 bg-white/5 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all'>
                <iframe 
                  src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3866.567086884617!2d74.44426!3d14.27787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDE2JzQwLjMiTiA3NMKwMjYnMzkuMyJF!5e0!3m2!1sen!2sin!4v1622548000000!5m2!1sen!2sin' 
                  width='100%' height='100%' style={{ border: 0 }} allowFullScreen={false} loading='lazy'
                ></iframe>
              </div>
            </div>
          </div>
          <div className='max-w-7xl mx-auto border-t border-white/5 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left'>
            <p className='text-xs font-black text-gray-500 uppercase tracking-[0.4em]'>© 2026 Mahalakshmi Homestay. All Rights Reserved.</p>
            <p className='text-xs font-black text-gray-500 uppercase tracking-[0.4em] flex items-center gap-2'>Luxury by the coast <Star size={12} className='text-brand-orange' fill='currentColor'/></p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
