import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, ParkingCircle, Wind, ShieldCheck, Home } from 'lucide-react';

const Homestay: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState('Ground Floor');

  const rooms = [
    { name: 'Ground Floor', price: '₹3,500', desc: 'Cool and comfortable coastal living right at the ground level.', img: 'https://images.unsplash.com/photo-1590392846639-29dbba1696a5?auto=format&fit=crop&q=80&w=1200' },
    { name: '1st Floor', price: '₹3,500', desc: 'Elevated backwater views with continuous fresh sea breeze.', img: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1200' },
    { name: 'Entire House', price: '₹7,000', desc: 'Complete privacy for large families. Access to all floors and amenities.', img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200' },
    { name: 'Attached Room Only', price: '₹2,000', desc: 'A private comfortable room featuring an exclusive attached bathroom.', img: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1200' },
    { name: 'Common Room Only', price: '₹1,500', desc: 'Budget-friendly cozy room with access to the common bathroom.', img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1200' },
    { name: '1st and 2nd Floor', price: '₹5,500', desc: 'Access to the upper levels, perfect for extended groups wanting elevated views.', img: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&q=80&w=1200' }
  ];

  const currentRoom = rooms.find(r => r.name === selectedOption) || rooms[0];

  return (
    <div className='pt-32 pb-20 px-6'>
      <section className='max-w-7xl mx-auto text-left'>
        <div className='text-left mb-20'>
          <span className='text-brand-blue font-black uppercase tracking-[0.6em] text-[10px] mb-4 block'>Luxury Accommodation</span>
          <h1 className='text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase'>Your Sanctuary <br /><span className='text-brand-orange italic lowercase tracking-normal'>Awaits</span></h1>
          <p className='text-xl text-gray-500 max-w-2xl leading-relaxed'>Thoughtfully designed spaces that blend modern comfort with traditional coastal charm.</p>
        </div>

        {/* Interactive Room Selector */}
        <div className='luxury-card p-4 md:p-12 mb-32 flex flex-col lg:flex-row gap-12 border-2 border-gray-100'>
           {/* Image Side */}
           <div className='lg:w-1/2 relative overflow-hidden rounded-[2.5rem] h-[400px] lg:h-auto'>
              <AnimatePresence mode="wait">
                 <motion.img 
                   key={currentRoom.img + currentRoom.name}
                   initial={{ opacity: 0, scale: 1.05 }}
                   animate={{ opacity: 1, scale: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 0.5 }}
                   src={currentRoom.img} 
                   className='absolute inset-0 w-full h-full object-cover'
                   alt='Room View'
                 />
              </AnimatePresence>
           </div>
           
           {/* Details Side */}
           <div className='lg:w-1/2 p-6 md:p-10 flex flex-col justify-between'>
              <div>
                 <div className='flex items-center gap-4 mb-8 text-brand-blue'>
                    <Home size={28}/>
                    <h3 className='text-3xl font-black uppercase tracking-tighter'>Rooms</h3>
                 </div>

                 <div className='mb-8'>
                    <div className='space-y-3'>
                       <label className='text-[10px] font-black text-gray-400 uppercase tracking-widest'>Select Accommodation</label>
                       <select 
                         value={selectedOption} 
                         onChange={(e) => setSelectedOption(e.target.value)}
                         className='w-full p-5 bg-gray-50 rounded-2xl outline-none font-bold text-brand-dark focus:ring-2 focus:ring-brand-blue/20 transition-all appearance-none cursor-pointer border border-gray-100'
                       >
                         <option value="1st Floor">1st Floor</option>
                         <option value="Ground Floor">Ground Floor</option>
                         <option value="Entire House">Entire House</option>
                         <option value="Attached Room Only">Attached Room Only</option>
                         <option value="Common Room Only">Common Room Only</option>
                         <option value="1st and 2nd Floor">1st and 2nd Floor</option>
                       </select>
                    </div>
                 </div>

                 <AnimatePresence mode="wait">
                   <motion.div 
                     key={currentRoom.desc}
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: -10 }}
                   >
                     <p className='text-gray-500 leading-relaxed font-medium mb-10 h-16'>{currentRoom.desc}</p>
                   </motion.div>
                 </AnimatePresence>
              </div>

              <div className='flex flex-col sm:flex-row justify-between sm:items-end pt-8 border-t border-gray-100 gap-6'>
                 <div>
                    <p className='text-[10px] text-gray-400 font-black uppercase tracking-widest mb-2'>Estimated Rate</p>
                    <AnimatePresence mode="wait">
                       <motion.p 
                         key={currentRoom.price}
                         initial={{ opacity: 0, x: -10 }}
                         animate={{ opacity: 1, x: 0 }}
                         className='text-5xl font-black text-brand-dark'
                       >
                         {currentRoom.price}
                       </motion.p>
                    </AnimatePresence>
                 </div>
                 <a href='/booking' className='btn-primary px-10 py-5 text-sm text-center'>Reserve Option</a>
              </div>
           </div>
        </div>

        {/* Features Grid */}
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
          {[{i:<ParkingCircle/>, t:'Free Parking'}, {i:<Wifi/>, t:'High Speed Wifi'}, {i:<Wind/>, t:'Comfortable Rooms'}, {i:<ShieldCheck/>, t:'Secure Stay'}].map((item, i) => (
            <div key={i} className='p-8 bg-white border border-gray-100 rounded-3xl text-center group hover:bg-brand-blue transition-colors cursor-default shadow-sm hover:shadow-xl'>
              <div className='text-brand-blue mb-4 group-hover:text-white flex justify-center scale-125 transition-colors'>{item.i}</div>
              <p className='font-black uppercase tracking-tighter text-sm group-hover:text-white transition-colors'>{item.t}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Homestay;
