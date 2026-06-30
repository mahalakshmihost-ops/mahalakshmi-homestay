import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sun, Sunset, Anchor, ArrowRight, Camera } from 'lucide-react';

const Boating: React.FC = () => {
  const packages = [
    { name: '1 Hour Explorer', price: '₹1,500', time: '60 Minutes', desc: 'A swift journey through the main backwater channels of Honnavar.' },
    { name: '1.5 Hour Voyage', price: '₹2,200', time: '90 Minutes', desc: 'Our signature cruise including mangrove exploration and sunset vantage points.' }
  ];

  return (
    <div className='pt-32 pb-20 px-6'>
      <section className='max-w-7xl mx-auto text-left'>
        <div className='text-left mb-20'>
          <span className='text-brand-teal font-black uppercase tracking-[0.6em] text-[10px] mb-4 block'>Aquatic Adventure</span>
          <h1 className='text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase text-left'>Backwater <span className='text-brand-blue italic font-serif lowercase tracking-normal'>Boating</span></h1>
          <p className='text-xl text-gray-500 max-w-3xl mx-auto leading-relaxed'>Cruise through the mirror-like waters of Honnavar and witness the ecosystem teeming with life.</p>
        </div>

        <div className='grid lg:grid-cols-2 gap-16 items-center mb-32 text-left'>
          <div className='luxury-card relative overflow-hidden group h-[500px] text-left'>
             <img src='https://images.unsplash.com/photo-1598971861713-54ad16a7e718?auto=format&fit=crop&q=80&w=1200' className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700' alt='Boating' />
             <div className='absolute inset-0 bg-gradient-to-t from-brand-dark/80 to-transparent flex items-end p-12 text-left'>
                <p className='text-white text-3xl font-black uppercase italic leading-none drop-shadow-lg text-left'>Scenic Routes <br /><span className='text-brand-teal text-xl not-italic text-left'>Mangrove Serenity</span></p>
             </div>
          </div>
          <div className='space-y-12 text-left'>
            <div className='bg-white p-10 luxury-card border-l-8 border-brand-teal text-left'>
               <h3 className='text-xs font-black text-brand-teal uppercase tracking-[0.4em] mb-4 text-left'>Availability</h3>
               <div className='flex items-center gap-6 text-left'>
                  <Clock className='text-brand-dark' size={40} />
                  <div className='text-left'>
                     <p className='text-4xl font-black tracking-tighter text-left'>06:00 AM — 06:00 PM</p>
                     <p className='text-gray-400 font-bold uppercase text-xs tracking-widest text-left'>Daily Operating Hours</p>
                  </div>
               </div>
            </div>
            <div className='grid grid-cols-2 gap-8 text-left'>
               {[{i:<Sun/>, t:'Sunrise Rides'}, {i:<Sunset/>, t:'Sunset Views'}, {i:<Anchor/>, t:'Family Friendly'}, {i:<Camera/>, t:'Photography'}].map((item, i) => (
                 <div key={i} className='space-y-4 text-left'>
                    <div className='w-12 h-12 bg-brand-teal/10 rounded-xl flex items-center justify-center text-brand-teal text-left'>{item.i}</div>
                    <p className='font-black uppercase text-sm tracking-tighter text-left'>{item.t}</p>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className='text-left mb-16'>
           <h2 className='text-3xl md:text-5xl font-black uppercase tracking-tighter text-left'>Choose Your <span className='text-brand-teal italic'>Voyage</span></h2>
        </div>

        <div className='grid md:grid-cols-2 gap-12 max-w-5xl text-left'>
           {packages.map((p, i) => (
             <motion.div key={i} whileHover={{ y: -10 }} className='luxury-card p-12 text-left relative overflow-hidden text-left'>
                <Anchor className='absolute -top-10 -right-10 text-gray-50 scale-[3] rotate-12' />
                <span className='text-[10px] font-black text-brand-blue uppercase tracking-widest block mb-4 text-left'>{p.time}</span>
                <h4 className='text-3xl font-black mb-4 uppercase tracking-tighter text-left'>{p.name}</h4>
                <p className='text-gray-500 mb-10 leading-relaxed font-medium text-left'>{p.desc}</p>
                <div className='flex justify-between items-center pt-8 border-t border-gray-100 text-left'>
                   <p className='text-5xl font-black tracking-tighter text-left'>{p.price}</p>
                   <a href='/booking' className='btn-primary text-xs flex items-center gap-3 text-left'>Reserve Voyage <ArrowRight size={14}/></a>
                </div>
             </motion.div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Boating;
