import React from 'react';
import { motion } from 'framer-motion';
import { Users, Gauge, ArrowRight } from 'lucide-react';

const Cars: React.FC = () => {
  const fleet = [
    { name: 'Swift Dzire', category: 'Premium Sedan', price: '₹2,500', cap: '4+1', img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800' },
    { name: 'Swift VDI', category: 'Compact Hatchback', price: '₹1,800', cap: '4+1', img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800' },
    { name: 'Innova Crysta', category: 'Luxury MPV', price: '₹4,500', cap: '6+1', img: 'https://images.unsplash.com/photo-1621932953986-15fcf084da0f?auto=format&fit=crop&q=80&w=800' }
  ];

  return (
    <div className='pt-32 pb-20 px-6'>
      <section className='max-w-7xl mx-auto text-left'>
        <div className='text-left mb-20'>
          <span className='text-brand-orange font-black uppercase tracking-[0.6em] text-[10px] mb-4 block text-left'>Mobility Services</span>
          <h1 className='text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase text-left'>Freedom To <br /><span className='text-brand-orange italic font-serif lowercase tracking-normal text-left'>Explore</span></h1>
          <p className='text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed text-center'>Premium rental fleet for your local sightseeing, beach hops, and comfortable commutes.</p>
        </div>
        <div className='grid md:grid-cols-3 gap-10 mb-32 text-left'>
           {fleet.map((car, i) => (
             <motion.div key={i} whileHover={{ y: -10 }} className='luxury-card group text-left'>
                <div className='h-64 overflow-hidden relative text-left'>
                   <img src={car.img} className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700' alt={car.name} />
                   <div className='absolute top-6 right-6 bg-brand-orange text-white px-6 py-2 rounded-full font-black text-xs shadow-xl text-center'>{car.category}</div>
                </div>
                <div className='p-10 text-left'>
                   <h3 className='text-3xl font-black mb-6 tracking-tighter uppercase text-left'>{car.name}</h3>
                   <div className='flex items-center gap-10 mb-10 text-left'>
                      <div className='flex items-center gap-2 text-gray-400 font-bold text-left'><Users size={18} className='text-brand-orange'/> <span className='text-sm text-left'>{car.cap}</span></div>
                      <div className='flex items-center gap-2 text-gray-400 font-bold text-left'><Gauge size={18} className='text-brand-orange'/> <span className='text-sm text-brand-dark uppercase tracking-widest text-left'>Self Drive</span></div>
                   </div>
                   <div className='flex justify-between items-end pt-8 border-t border-gray-50 text-left'>
                      <div className='text-left'>
                         <p className='text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1 text-left'>Daily Rate</p>
                         <p className='text-4xl font-black text-brand-dark text-left'>{car.price}</p>
                      </div>
                      <a href='/booking' className='w-14 h-14 bg-brand-dark text-white rounded-2xl flex items-center justify-center hover:bg-brand-orange transition-all shadow-xl'><ArrowRight size={24}/></a>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>
        <div className='bg-brand-orange p-12 md:p-24 rounded-[3rem] text-white flex flex-col md:flex-row justify-between items-center gap-16 text-left'>
           <div className='max-w-xl text-left'>
              <h2 className='text-4xl md:text-6xl font-black uppercase leading-none tracking-tighter mb-8 text-left'>Travel Without <br />Boundaries</h2>
              <p className='text-white/80 text-lg font-medium leading-relaxed mb-10 text-left text-left text-left'>Whether it's an airport pickup or a week-long coastal road trip, our well-maintained fleet is at your service.</p>
              <div className='flex flex-wrap gap-4 text-left'>
                 {['Local Sightseeing', 'Airport Pickup', 'Clean Vehicles', 'Transparent Pricing'].map((t, i) => (
                   <span key={i} className='bg-white/10 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest border border-white/20 text-left'>{t}</span>
                 ))}
              </div>
           </div>
           <div className='w-full md:w-1/3 space-y-6 text-left'>
              {[ {t:'Transparent Billing', d:'No hidden costs, daily rates as advertised.'}, {t:'Well Maintained', d:'Regular servicing to ensure safety.'} ].map((f,i)=>(
                 <div key={i} className='bg-white/5 p-8 rounded-3xl border border-white/10 text-left'>
                    <h4 className='font-black uppercase tracking-widest mb-2 text-sm text-left text-left'>{f.t}</h4>
                    <p className='text-white/60 text-xs font-medium text-left text-left'>{f.d}</p>
                 </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Cars;