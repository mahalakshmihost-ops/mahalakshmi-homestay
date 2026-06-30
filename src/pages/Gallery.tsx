import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';

const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const categories = ['All', 'Rooms', 'Boating', 'Cars', 'Food', 'Exterior'];
  
  const images = [
    { cat: 'Rooms', url: 'https://images.unsplash.com/photo-1590392846639-29dbba1696a5?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Boating', url: 'https://images.unsplash.com/photo-1598971861713-54ad16a7e718?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Cars', url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Food', url: 'https://images.unsplash.com/photo-1616070829624-88405a488496?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Exterior', url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Rooms', url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Boating', url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800' },
    { cat: 'Food', url: 'https://images.unsplash.com/photo-1567306301498-51c6e28b84d1?auto=format&fit=crop&q=80&w=800' }
  ];

  const filteredImages = activeCategory === 'All' ? images : images.filter(img => img.cat === activeCategory);

  return (
    <div className='pt-32 pb-20 px-6'>
      <div className='max-w-7xl mx-auto text-left'>
        <div className='mb-20 text-left'>
          <span className='text-brand-blue font-black uppercase tracking-[0.6em] text-[10px] mb-4 block'>Visual Chronicles</span>
          <h1 className='text-5xl md:text-7xl font-black mb-8 uppercase tracking-tighter'>The <span className='text-brand-blue italic'>Gallery</span></h1>
          <div className='flex flex-wrap justify-start gap-4'>
            {categories.map(cat => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${activeCategory === cat ? 'bg-brand-blue text-white shadow-xl scale-110' : 'bg-white text-gray-400 border border-gray-100 hover:border-brand-blue hover:text-brand-blue'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left'>
          <AnimatePresence mode='popLayout'>
            {filteredImages.map((img) => (
              <motion.div 
                key={img.url}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className='luxury-card aspect-square relative group cursor-pointer'
                onClick={() => setSelectedImg(img.url)}
              >
                <img src={img.url} className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700' alt={img.cat} />
                <div className='absolute inset-0 bg-brand-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center'>
                   <div className='w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-300'>
                      <Maximize2 className='text-brand-dark' size={20}/>
                   </div>
                </div>
                <div className='absolute bottom-6 left-6 z-10'>
                   <span className='px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-[8px] font-black text-white uppercase tracking-widest border border-white/20'>{img.cat}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='fixed inset-0 z-[100] bg-brand-dark/95 backdrop-blur-xl flex items-center justify-center p-6'
            onClick={() => setSelectedImg(null)}
          >
            <button className='absolute top-10 right-10 text-white hover:rotate-90 transition-transform duration-300'><X size={40}/></button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImg} 
              className='max-w-full max-h-full rounded-3xl shadow-2xl border-4 border-white/10' 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
