import React from 'react';
import { CookingPot, Fish, Leaf, Users, Phone } from 'lucide-react';

const Food: React.FC = () => {
  const dishes = [
    { name: 'Bangda Fish Fry', desc: 'Fresh Mackerel marinated in coastal spices and shallow fried to perfection.', price: '₹250', tag: 'Seafood Special' },
    { name: 'Prawns Sukka', desc: 'Juicy prawns cooked with grated coconut and roasted spices.', price: '₹350', tag: 'Must Try' },
    { name: 'Coastal Veg Thali', desc: 'Assortment of traditional vegetarian curries, rice, and sides.', price: '₹180', tag: 'Vegetarian' },
    { name: 'Chicken Curry', desc: 'Slow-cooked chicken in a rich, spicy coconut gravy.', price: '₹220', tag: 'Traditional' }
  ];

  return (
    <div className='pt-32 pb-20 px-6'>
      <section className='max-w-7xl mx-auto text-left'>
        <div className='text-left mb-20'>
          <span className='text-brand-green font-black uppercase tracking-[0.6em] text-[10px] mb-4 block'>Homemade Gastronomy</span>
          <h1 className='text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase text-left'>The Taste <br /><span className='text-brand-green italic font-serif lowercase tracking-normal'>Of The Coast</span></h1>
          <p className='text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed text-center'>Authentic, traditional homemade coastal cuisine prepared with love and local ingredients. Available exclusively on pre-order.</p>
        </div>
        <div className='grid lg:grid-cols-2 gap-20 mb-32 items-center text-left'>
           <div className='space-y-12 text-left'>
              <div className='space-y-4 text-left'>
                 <h2 className='text-4xl font-black uppercase tracking-tighter text-left text-left'>Freshly Prepared <br /><span className='text-brand-green italic text-left'>Just For You</span></h2>
                 <p className='text-gray-500 font-medium leading-relaxed text-left'>We do not serve pre-cooked meals. Every dish is started once we receive your order, ensuring maximum flavor and freshness.</p>
              </div>
              <div className='grid grid-cols-2 gap-8 text-left'>
                 {[{i:<Fish/>, t:'Seafood Specialties'}, {i:<Leaf/>, t:'Vegetarian Options'}, {i:<Users/>, t:'Group Meals'}, {i:<CookingPot/>, t:'Local Spices'}].map((item, i) => (
                   <div key={i} className='flex gap-4 items-start text-left'>
                      <div className='w-10 h-10 bg-brand-green/10 rounded-xl flex shrink-0 items-center justify-center text-brand-green text-left'>{item.i}</div>
                      <p className='font-black uppercase text-xs tracking-widest leading-tight pt-2 text-left'>{item.t}</p>
                   </div>
                 ))}
              </div>
              <div className='bg-white p-8 luxury-card border-l-8 border-brand-green text-left'>
                 <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 text-left'>Pre-order Hotline</p>
                 <div className='flex items-center gap-4 text-brand-dark text-left'>
                    <Phone size={24} className='text-brand-green' />
                    <span className='text-2xl font-black tracking-widest text-left text-left'>8431232860</span>
                 </div>
              </div>
           </div>
           <div className='grid grid-cols-2 gap-6'>
              <div className='space-y-6 pt-12'>
                 <img src='https://images.unsplash.com/photo-1616070829624-88405a488496?auto=format&fit=crop&q=80&w=800' className='rounded-3xl h-80 w-full object-cover shadow-2xl grayscale hover:grayscale-0 transition-all' alt='Dish 1'/>
                 <img src='https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800' className='rounded-3xl h-64 w-full object-cover shadow-2xl grayscale hover:grayscale-0 transition-all' alt='Dish 2'/>
              </div>
              <div className='space-y-6'>
                 <img src='https://images.unsplash.com/photo-1596797038530-2c39da050da9?auto=format&fit=crop&q=80&w=800' className='rounded-3xl h-64 w-full object-cover shadow-2xl grayscale hover:grayscale-0 transition-all' alt='Dish 3'/>
                 <img src='https://images.unsplash.com/photo-1616070829624-88405a488496?auto=format&fit=crop&q=80&w=800' className='rounded-3xl h-80 w-full object-cover shadow-2xl grayscale hover:grayscale-0 transition-all' alt='Dish 4'/>
              </div>
           </div>
        </div>
        <div className='max-w-5xl mx-auto text-left'>
           <div className='text-center mb-16 text-left'>
              <h2 className='text-3xl md:text-5xl font-black uppercase tracking-tighter text-center'>Popular <span className='text-brand-green italic text-left'>Selections</span></h2>
           </div>
           <div className='grid md:grid-cols-2 gap-8 text-left'>
              {dishes.map((dish, i) => (
                <div key={i} className='p-8 bg-white border border-gray-100 rounded-3xl flex justify-between items-center group hover:border-brand-green transition-all shadow-sm hover:shadow-xl text-left'>
                   <div className='text-left'>
                      <span className='text-[10px] font-black text-brand-green uppercase tracking-widest mb-2 block text-left'>{dish.tag}</span>
                      <h4 className='text-2xl font-black uppercase tracking-tighter mb-2 text-left'>{dish.name}</h4>
                      <p className='text-gray-400 text-xs font-bold text-left'>{dish.desc}</p>
                   </div>
                   <div className='text-right'>
                      <p className='text-2xl font-black text-brand-dark text-right'>{dish.price}</p>
                      <a href='/booking' className='text-[10px] font-black text-brand-green uppercase tracking-widest mt-2 block border-b-2 border-brand-green/20 pb-0.5 text-right'>Pre-Order</a>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Food;