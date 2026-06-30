import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, QrCode, Download, Send, Phone, MessageCircle, User, Calendar, Users, Home, Anchor, Car, CookingPot, Mail, MapPin, XCircle, Clock, Plus, Minus, ArrowLeft, Edit3, ShoppingBag } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { parseISO, differenceInDays, isValid } from 'date-fns';

const EMAILJS_SERVICE_ID = 'service_ntov0s3'; 
const EMAILJS_BOOKING_TEMPLATE_ID = 'template_booking'; 
const EMAILJS_PUBLIC_KEY = 'eFdPcinuiPwQMOwbT';

const BOOKED_DATES = [
  { start: '2026-12-24', end: '2026-12-31' }, 
  { start: '2027-01-01', end: '2027-01-05' }
];

const BOOKED_CARS = [
  { start: '2026-11-10', end: '2026-11-15' }
];

const CAR_OPTIONS = [
  { id: 'dzire', name: 'Swift Dzire (Petrol Sedan)', price: 1800 },
  { id: 'vdi', name: 'Swift VDI (Diesel Compact)', price: 1500 }
];

const BOATING_SLOTS = [
  "06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", 
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"
];

const FOOD_MENU = {
  veg: [
    { id: 'v1', name: 'Veg Thali', price: 150 },
    { id: 'v2', name: 'Chapati', price: 15 },
    { id: 'v3', name: 'Dosa', price: 40 },
    { id: 'v4', name: 'Onion Bhaji', price: 60 },
    { id: 'v5', name: 'Dal Fry', price: 120 }
  ],
  nonVeg: [
    { id: 'nv1', name: 'Bangda Masala', price: 220 },
    { id: 'nv2', name: 'Bangda Fry', price: 200 },
    { id: 'nv3', name: 'Bangda Curry', price: 200 },
    { id: 'nv4', name: 'Tarle (Sardines) Curry', price: 150 },
    { id: 'nv5', name: 'Tarle Fry', price: 150 },
    { id: 'nv6', name: 'Angel (Anjal) Fry', price: 300 },
    { id: 'nv7', name: 'Prawns Kabab', price: 280 },
    { id: 'nv8', name: 'Prawns Sukka', price: 300 },
    { id: 'nv9', name: 'Sea Shell Sukka', price: 250 },
    { id: 'nv10', name: 'Non-Veg Meal', price: 250 }
  ]
};

const Booking: React.FC = () => {
  const [step, setStep] = useState<'form' | 'summary' | 'success'>('form');
  const [loading, setLoading] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [availability, setAvailability] = useState<'idle' | 'checking' | 'available' | 'booked'>('idle');
  
  // Global Information
  const [globalInfo, setGlobalInfo] = useState({
    name: '', phone: '', email: '', origin: '', requirements: '',
    checkIn: '', checkOut: '', guests: '1'
  });

  // Services State (Cart) - ALL visible at once
  const [services, setServices] = useState({
    homestay: true,
    boating: false,
    rentalCar: false
  });

  // Configurations
  const [homestay, setHomestay] = useState({ floor: '1st Floor', roomType: 'AC' });
  const [boating, setBoating] = useState({ duration: '1 Hour', slot: '06:00 AM' });
  const [car, setCar] = useState({ carModel: 'dzire' });
  const [foodOrder, setFoodOrder] = useState<Record<string, number>>({});
  const [foodTab, setFoodTab] = useState<'veg' | 'nonVeg'>('veg');

  const updateFood = (id: string, delta: number) => {
    setFoodOrder(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

  useEffect(() => {
    setAvailability('idle');
  }, [globalInfo.checkIn, globalInfo.checkOut, services, car.carModel]);

  const breakdown = useMemo(() => {
    let days = 1;
    if (globalInfo.checkIn && globalInfo.checkOut) {
      const start = parseISO(globalInfo.checkIn);
      const end = parseISO(globalInfo.checkOut);
      if (isValid(start) && isValid(end)) {
        days = Math.max(1, differenceInDays(end, start));
      }
    }

    let homestayCost = 0;
    if (services.homestay) {
      homestayCost = (homestay.roomType === 'AC' ? 3500 : 3000) * days;
      if (homestay.floor === 'Entire House') homestayCost = 7000 * days;
      if (homestay.floor === 'Attached Room Only') homestayCost = 2000 * days;
      if (homestay.floor === 'Common Room Only') homestayCost = 1500 * days;
      if (homestay.floor === '1st and 2nd Floor') homestayCost = 5500 * days;
    }

    let boatingCost = 0;
    if (services.boating) {
      boatingCost = boating.duration === '1 Hour' ? 1300 : 1600;
    }

    let carCost = 0;
    if (services.rentalCar) {
      const price = CAR_OPTIONS.find(c => c.id === car.carModel)?.price || 1500;
      carCost = price * days;
    }

    let foodCost = 0;
    const allFood = [...FOOD_MENU.veg, ...FOOD_MENU.nonVeg];
    Object.entries(foodOrder).forEach(([id, qty]) => {
      const item = allFood.find(i => i.id === id);
      if (item) foodCost += item.price * qty;
    });

    const hasFood = Object.keys(foodOrder).length > 0;
    const total = homestayCost + boatingCost + carCost + foodCost;

    return { days, homestayCost, boatingCost, carCost, foodCost, total, hasFood };
  }, [globalInfo.checkIn, globalInfo.checkOut, services, homestay, boating, car, foodOrder]);

  const handleCheckAvailability = (e: React.FormEvent) => {
    e.preventDefault();

    if (!services.homestay && !services.boating && !services.rentalCar && !breakdown.hasFood) {
      alert("Please include at least one service in your itinerary.");
      return;
    }

    if ((services.homestay || services.rentalCar) && (!globalInfo.checkIn || !globalInfo.checkOut)) {
      alert("Please select Check-In and Check-Out dates for your accommodation/car rental.");
      return;
    }

    if ((services.boating || breakdown.hasFood) && !globalInfo.checkIn) {
      alert("Please select at least a Check-In date for your activity/food order.");
      return;
    }

    setAvailability('checking');

    // Simulate API Check
    setTimeout(() => {
      const start = parseISO(globalInfo.checkIn);
      const end = globalInfo.checkOut ? parseISO(globalInfo.checkOut) : start;
      
      if (globalInfo.checkOut && start >= end) {
        alert("Check-Out date must be after Check-In date.");
        setAvailability('idle');
        return;
      }

      let isBooked = false;
      if (services.homestay) {
        isBooked = BOOKED_DATES.some(b => (start < parseISO(b.end) && end > parseISO(b.start)));
      }
      if (!isBooked && services.rentalCar) {
        isBooked = BOOKED_CARS.some(b => (start < parseISO(b.end) && end > parseISO(b.start)));
      }

      if (isBooked) {
        setAvailability('booked');
      } else {
        setAvailability('available');
        setStep('summary'); // Proceed to Summary Step directly on available
      }
    }, 1000);
  };

  const handleConfirmBooking = async () => {
    setLoading(true);
    const ref = 'MH' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    let activeList = [];
    let specifics = '';

    if (services.homestay) {
        activeList.push('Homestay');
        specifics += `[Homestay] Floor: ${homestay.floor}, Type: ${homestay.roomType}\n`;
    }
    if (services.boating) {
        activeList.push('Boating');
        specifics += `[Boating] Duration: ${boating.duration}, Time: ${boating.slot}\n`;
    }
    if (services.rentalCar) {
        activeList.push('Rental Car');
        specifics += `[Rental Car] Vehicle: ${CAR_OPTIONS.find(c=>c.id === car.carModel)?.name}\n`;
    }
    if (breakdown.hasFood) {
        activeList.push('Food Order');
        const allFood = [...FOOD_MENU.veg, ...FOOD_MENU.nonVeg];
        const fStr = Object.entries(foodOrder).map(([k,v]) => `${allFood.find(i=>i.id===k)?.name} (x${v})`).join(', ');
        specifics += `[Food] ${fStr}\n`;
    }

    const dateStr = globalInfo.checkOut 
      ? `${globalInfo.checkIn} to ${globalInfo.checkOut}` 
      : `${globalInfo.checkIn}`;

    const bookingDetails = {
        order_number: ref,
        guest_name: globalInfo.name,
        guest_email: globalInfo.email,
        guest_phone: globalInfo.phone,
        guest_origin: globalInfo.origin,
        service: activeList.join(', '),
        date: dateStr,
        guests: globalInfo.guests,
        details: specifics,
        requirements: globalInfo.requirements,
        total_amount: breakdown.total,
        admin_email: 'mahalakshmihost@gmail.com'
    };

    try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_BOOKING_TEMPLATE_ID, bookingDetails, EMAILJS_PUBLIC_KEY);
    } catch (error) {
        console.error("Email send failed:", error);
    }

    setBookingRef(ref);
    setLoading(false);
    setStep('success');
  };

  return (
    <div className='pt-32 pb-20 px-6 min-h-screen bg-[#F8F9FA] print:p-0 print:bg-white print:min-h-0 print:block'>
      <div className='max-w-5xl mx-auto'>
        <AnimatePresence mode='wait'>
          
          {/* STEP 1: FORM */}
          {step === 'form' && (
            <motion.div key='form' initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
              <div className='text-left mb-10'>
                <h1 className='text-5xl md:text-7xl font-black mb-4 uppercase tracking-tighter text-brand-dark'>Craft Your <span className='text-brand-blue italic font-serif lowercase tracking-normal'>Itinerary</span></h1>
                <p className='text-gray-500 font-bold uppercase tracking-widest text-[10px]'>Select and combine all the services you need for your perfect coastal escape</p>
              </div>

              <form onSubmit={handleCheckAvailability} className='space-y-12 text-left'>
                
                {/* Global Contact Info */}
                <div className='bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-10'>
                  <div className='flex items-center gap-3 border-b border-gray-100 pb-4'>
                    <User className='text-brand-blue' size={24}/>
                    <h2 className='text-xl font-black uppercase tracking-widest text-brand-dark'>Guest Details</h2>
                  </div>

                  <div className='grid md:grid-cols-2 gap-8'>
                    <div className='space-y-3'>
                      <label className='text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4'>Full Name</label>
                      <input required type='text' value={globalInfo.name} onChange={e=>setGlobalInfo({...globalInfo, name: e.target.value})} className='w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all font-bold text-base md:text-sm' placeholder='John Doe'/>
                    </div>
                    <div className='space-y-3'>
                      <label className='text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4'>Email Address</label>
                      <input required type='email' value={globalInfo.email} onChange={e=>setGlobalInfo({...globalInfo, email: e.target.value})} className='w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all font-bold text-base md:text-sm' placeholder='john@example.com'/>
                    </div>
                    <div className='space-y-3'>
                      <label className='text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4'>Phone / WhatsApp</label>
                      <input required type='tel' value={globalInfo.phone} onChange={e=>setGlobalInfo({...globalInfo, phone: e.target.value})} className='w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all font-bold text-base md:text-sm' placeholder='+91 99999 99999'/>
                    </div>
                    <div className='space-y-3'>
                      <label className='text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4'>Traveling From</label>
                      <input required type='text' value={globalInfo.origin} onChange={e=>setGlobalInfo({...globalInfo, origin: e.target.value})} className='w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all font-bold text-base md:text-sm' placeholder='City / State'/>
                    </div>
                  </div>
                </div>

                {/* Global Dates */}
                <div className='bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-10'>
                  <div className='flex items-center gap-3 border-b border-gray-100 pb-4'>
                    <Calendar className='text-brand-orange' size={24}/>
                    <h2 className='text-xl font-black uppercase tracking-widest text-brand-dark'>Itinerary Dates</h2>
                  </div>

                  <div className='grid md:grid-cols-3 gap-8'>
                    <div className='space-y-3'>
                      <label className='text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4'>Arrival Date</label>
                      <input required type='date' value={globalInfo.checkIn} onChange={e=>setGlobalInfo({...globalInfo, checkIn: e.target.value})} className='w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all font-bold text-base md:text-sm'/>
                    </div>
                    <div className='space-y-3'>
                      <label className='text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4'>Departure Date <span className="text-gray-400 normal-case font-normal">(Optional for day trips)</span></label>
                      <input type='date' value={globalInfo.checkOut} onChange={e=>setGlobalInfo({...globalInfo, checkOut: e.target.value})} className='w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all font-bold text-base md:text-sm'/>
                    </div>
                    <div className='space-y-3'>
                      <label className='text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4'>Total Guests</label>
                      <select value={globalInfo.guests} onChange={e=>setGlobalInfo({...globalInfo, guests: e.target.value})} className='w-full px-6 py-4 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all font-bold appearance-none text-base md:text-sm'>
                        {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(n => <option key={n} value={n}>{n} Guests</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                {/* STACKED SERVICES */}
                <div className='space-y-8'>
                  
                  {/* Homestay Card */}
                  <div className={`p-8 md:p-12 rounded-[2.5rem] shadow-sm border transition-all ${services.homestay ? 'bg-white border-brand-blue/30' : 'bg-gray-50 border-gray-100 opacity-70'}`}>
                    <label className="flex items-center gap-4 cursor-pointer mb-8 w-fit">
                        <input type="checkbox" checked={services.homestay} onChange={e => setServices({...services, homestay: e.target.checked})} className="w-6 h-6 accent-brand-blue cursor-pointer" />
                        <span className="font-black text-brand-dark uppercase tracking-widest text-lg flex items-center gap-3"><Home className="text-brand-blue"/> Add Homestay Accommodation</span>
                    </label>
                    
                    <div className={`grid md:grid-cols-2 gap-10 transition-opacity ${!services.homestay && 'pointer-events-none opacity-50'}`}>
                      <div className='space-y-4'>
                        <label className='text-[11px] font-black text-gray-400 uppercase tracking-widest ml-4'>Select Accommodation</label>
                        <select value={homestay.floor} onChange={e=>setHomestay({...homestay, floor: e.target.value})} className='w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-brand-blue/20 transition-all font-bold appearance-none'>
                          <option value='1st Floor'>1st Floor (Standard)</option>
                          <option value='Ground Floor'>Ground Floor</option>
                          <option value='Entire House'>Entire House</option>
                          <option value='Attached Room Only'>Attached Room Only</option>
                          <option value='Common Room Only'>Common Room Only</option>
                          <option value='1st and 2nd Floor'>1st and 2nd Floor</option>
                        </select>
                      </div>
                      <div className='space-y-4'>
                        <label className='text-[11px] font-black text-gray-400 uppercase tracking-widest ml-4'>Room Type</label>
                        <div className='flex gap-4 p-2 bg-gray-50 border border-gray-100 rounded-2xl'>
                          {['Non-AC', 'AC'].map(t => <button key={t} type="button" onClick={()=>{setHomestay({...homestay, roomType: t}); setServices({...services, homestay: true})}} className={`flex-1 py-3 font-black transition-all uppercase text-[10px] rounded-xl tracking-widest ${homestay.roomType === t ? 'bg-brand-blue text-white shadow-md' : 'text-gray-400 hover:text-brand-blue'}`}>{t}</button>)}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Boating Card */}
                  <div className={`p-8 md:p-12 rounded-[2.5rem] shadow-sm border transition-all ${services.boating ? 'bg-white border-brand-teal/30' : 'bg-gray-50 border-gray-100 opacity-70'}`}>
                    <label className="flex items-center gap-4 cursor-pointer mb-8 w-fit">
                        <input type="checkbox" checked={services.boating} onChange={e => setServices({...services, boating: e.target.checked})} className="w-6 h-6 accent-brand-teal cursor-pointer" />
                        <span className="font-black text-brand-dark uppercase tracking-widest text-lg flex items-center gap-3"><Anchor className="text-brand-teal"/> Add Backwater Boating</span>
                    </label>

                    <div className={`grid md:grid-cols-2 gap-10 transition-opacity ${!services.boating && 'pointer-events-none opacity-50'}`}>
                      <div className='space-y-4'>
                        <label className='text-[11px] font-black text-gray-400 uppercase tracking-widest ml-4'>Duration</label>
                        <div className='flex gap-4 p-2 bg-gray-50 border border-gray-100 rounded-2xl'>
                          {[{t: '1 Hour', p: '₹1300'}, {t: '1.5 Hour', p: '₹1600'}].map(d => (
                            <button key={d.t} type="button" onClick={()=>{setBoating({...boating, duration: d.t}); setServices({...services, boating: true})}} className={`flex-1 py-3 font-black transition-all uppercase text-[10px] rounded-xl tracking-widest flex flex-col items-center justify-center gap-1 ${boating.duration === d.t ? 'bg-brand-teal text-white shadow-md' : 'text-gray-400 hover:text-brand-teal'}`}><span>{d.t}</span><span className='opacity-80'>{d.p}</span></button>
                          ))}
                        </div>
                      </div>
                      <div className='space-y-4'>
                        <label className='text-[11px] font-black text-gray-400 uppercase tracking-widest ml-4'>Preferred Time Slot</label>
                        <div className='relative'>
                           <Clock className='absolute left-6 top-1/2 -translate-y-1/2 text-brand-teal' size={18}/>
                           <select value={boating.slot} onChange={e=>{setBoating({...boating, slot: e.target.value}); setServices({...services, boating: true})}} className='w-full pl-16 pr-8 py-5 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-brand-teal/20 transition-all font-bold appearance-none'>
                             {BOATING_SLOTS.map(slot => <option key={slot} value={slot}>{slot}</option>)}
                           </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Rental Car Card */}
                  <div className={`p-8 md:p-12 rounded-[2.5rem] shadow-sm border transition-all ${services.rentalCar ? 'bg-white border-brand-orange/30' : 'bg-gray-50 border-gray-100 opacity-70'}`}>
                    <label className="flex items-center gap-4 cursor-pointer mb-8 w-fit">
                        <input type="checkbox" checked={services.rentalCar} onChange={e => setServices({...services, rentalCar: e.target.checked})} className="w-6 h-6 accent-brand-orange cursor-pointer" />
                        <span className="font-black text-brand-dark uppercase tracking-widest text-lg flex items-center gap-3"><Car className="text-brand-orange"/> Add Rental Car</span>
                    </label>

                    <div className={`grid sm:grid-cols-2 gap-6 transition-opacity ${!services.rentalCar && 'pointer-events-none opacity-50'}`}>
                      {CAR_OPTIONS.map(c => (
                        <button key={c.id} type="button" onClick={()=>{setCar({...car, carModel: c.id}); setServices({...services, rentalCar: true})}} className={`p-6 bg-gray-50 rounded-2xl text-left border-2 transition-all ${car.carModel === c.id ? 'border-brand-orange shadow-lg bg-white' : 'border-transparent hover:border-brand-orange/30'}`}>
                           <span className='block font-black uppercase text-base md:text-sm mb-2 text-brand-dark'>{c.name}</span>
                           <span className='text-[10px] font-black text-brand-orange uppercase tracking-widest'>₹{c.price} / Day</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Food Order Card */}
                  <div className={`p-8 md:p-12 rounded-[2.5rem] shadow-sm border transition-all ${breakdown.hasFood ? 'bg-white border-brand-green/30' : 'bg-gray-50 border-gray-100'}`}>
                    <div className="flex items-center gap-4 mb-8">
                        <CookingPot className="text-brand-green w-6 h-6"/>
                        <span className="font-black text-brand-dark uppercase tracking-widest text-lg flex items-center gap-3">Add Food Order</span>
                    </div>
                    <p className='text-xs font-bold text-gray-500 mb-6'>Items with a quantity greater than 0 will automatically be added to your itinerary.</p>

                    <div className='flex gap-4 p-2 bg-gray-50 border border-gray-100 rounded-2xl mb-8'>
                      <button type="button" onClick={()=>setFoodTab('veg')} className={`flex-1 py-3 font-black transition-all uppercase text-[10px] rounded-xl tracking-widest ${foodTab === 'veg' ? 'bg-brand-green text-white shadow-md' : 'text-gray-400 hover:text-brand-green'}`}>Vegetarian</button>
                      <button type="button" onClick={()=>setFoodTab('nonVeg')} className={`flex-1 py-3 font-black transition-all uppercase text-[10px] rounded-xl tracking-widest ${foodTab === 'nonVeg' ? 'bg-red-500 text-white shadow-md' : 'text-gray-400 hover:text-red-500'}`}>Non-Vegetarian</button>
                   </div>
                   <div className='grid sm:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar'>
                      {FOOD_MENU[foodTab].map(item => (
                        <div key={item.id} className='bg-gray-50 hover:bg-white p-4 rounded-2xl flex justify-between items-center border border-gray-100 transition-all'>
                           <div>
                             <p className='font-black uppercase text-xs text-brand-dark'>{item.name}</p>
                             <p className='text-[10px] font-black text-gray-500 tracking-widest mt-1'>₹{item.price}</p>
                           </div>
                           <div className='flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-1 shadow-sm'>
                              <button type="button" onClick={()=>updateFood(item.id, -1)} className='p-2 text-gray-400 hover:text-red-500'><Minus size={14}/></button>
                              <span className='font-black text-base md:text-sm w-4 text-center'>{foodOrder[item.id] || 0}</span>
                              <button type="button" onClick={()=>updateFood(item.id, 1)} className='p-2 text-gray-400 hover:text-brand-green'><Plus size={14}/></button>
                           </div>
                        </div>
                      ))}
                   </div>
                  </div>

                </div>

                {/* Submit Block */}
                <div className='pt-8 flex flex-col md:flex-row items-center justify-between gap-6 sticky bottom-6 bg-white/90 backdrop-blur-xl p-6 rounded-3xl border border-gray-100 shadow-2xl z-50'>
                  <div>
                    {availability === 'booked' && (
                       <p className='text-red-500 font-bold flex items-center gap-2'><XCircle size={18}/> Dates unavailable for selected services.</p>
                    )}
                    {availability !== 'booked' && (
                       <p className='text-brand-dark font-black uppercase tracking-widest text-xs'>Total Estimate: <span className="text-2xl text-brand-green ml-2">₹{breakdown.total}</span></p>
                    )}
                  </div>
                  <button 
                    type="submit"
                    className='w-full md:w-auto px-12 py-5 bg-brand-dark text-white rounded-2xl font-black text-base md:text-sm uppercase tracking-widest shadow-xl hover:bg-brand-blue transition-all flex items-center justify-center gap-3'
                  >
                    {availability === 'checking' ? 'Validating...' : 'Review & Book'} <ArrowLeft className="rotate-180" size={18}/>
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 2: SUMMARY & REVIEW */}
          {step === 'summary' && (
            <motion.div key='summary' initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className='max-w-3xl mx-auto'>
              <div className='mb-8 flex items-center justify-between'>
                 <h2 className='text-4xl md:text-5xl font-black uppercase tracking-tighter text-brand-dark'>Review <span className='text-brand-moss italic font-serif lowercase tracking-normal'>Itinerary</span></h2>
                 <button onClick={() => setStep('form')} className='text-brand-blue font-bold uppercase tracking-widest text-[10px] flex items-center gap-2 hover:underline'><Edit3 size={14}/> Edit Form</button>
              </div>

              <div className='bg-white rounded-[2.5rem] shadow-xl border border-gray-100 p-8 md:p-14 mb-10 relative overflow-hidden'>
                 {/* Design Accents */}
                 <div className="absolute top-0 right-0 w-64 h-64 bg-brand-moss/5 rounded-bl-[100px] pointer-events-none"></div>

                 <div className='grid md:grid-cols-2 gap-8 mb-12 border-b border-gray-100 pb-8'>
                    <div>
                      <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1'>Guest Name</p>
                      <p className='font-bold text-lg'>{globalInfo.name}</p>
                    </div>
                    <div>
                      <p className='text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1'>Travel Dates</p>
                      <p className='font-bold text-lg text-brand-dark'>{globalInfo.checkIn} {globalInfo.checkOut && `to ${globalInfo.checkOut}`}</p>
                    </div>
                 </div>

                 <div className='space-y-6'>
                   <p className='text-[11px] font-black text-brand-dark uppercase tracking-[0.3em] border-b border-gray-100 pb-4'>Selected Services</p>
                   
                   {services.homestay && (
                     <div className='flex justify-between items-center bg-gray-50 p-6 rounded-2xl'>
                       <div>
                         <p className='font-black uppercase tracking-widest text-base md:text-sm text-brand-blue'>Homestay Accommodation</p>
                         <p className='text-xs font-bold text-gray-500 mt-1'>{homestay.floor} • {homestay.roomType} • {breakdown.days} Night(s)</p>
                       </div>
                       <p className='font-black text-xl text-brand-dark'>₹{breakdown.homestayCost}</p>
                     </div>
                   )}

                   {services.boating && (
                     <div className='flex justify-between items-center bg-gray-50 p-6 rounded-2xl'>
                       <div>
                         <p className='font-black uppercase tracking-widest text-base md:text-sm text-brand-teal'>Backwater Boating</p>
                         <p className='text-xs font-bold text-gray-500 mt-1'>{boating.duration} • Slot: {boating.slot}</p>
                       </div>
                       <p className='font-black text-xl text-brand-dark'>₹{breakdown.boatingCost}</p>
                     </div>
                   )}

                   {services.rentalCar && (
                     <div className='flex justify-between items-center bg-gray-50 p-6 rounded-2xl'>
                       <div>
                         <p className='font-black uppercase tracking-widest text-base md:text-sm text-brand-orange'>Rental Car</p>
                         <p className='text-xs font-bold text-gray-500 mt-1'>{CAR_OPTIONS.find(c=>c.id===car.carModel)?.name} • {breakdown.days} Day(s)</p>
                       </div>
                       <p className='font-black text-xl text-brand-dark'>₹{breakdown.carCost}</p>
                     </div>
                   )}

                   {breakdown.hasFood && (
                     <div className='flex justify-between items-start bg-gray-50 p-6 rounded-2xl'>
                       <div>
                         <p className='font-black uppercase tracking-widest text-base md:text-sm text-brand-green'>Food Order</p>
                         <div className='mt-2 space-y-1'>
                            {Object.entries(foodOrder).map(([id, qty]) => {
                               const item = [...FOOD_MENU.veg, ...FOOD_MENU.nonVeg].find(i=>i.id===id);
                               return item ? <p key={id} className='text-[11px] font-bold text-gray-500'>{qty}x {item.name}</p> : null;
                            })}
                         </div>
                       </div>
                       <p className='font-black text-xl text-brand-dark mt-1'>₹{breakdown.foodCost}</p>
                     </div>
                   )}
                 </div>

                 {/* Grand Total */}
                 <div className='mt-12 pt-8 border-t-2 border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6'>
                    <div>
                      <p className='text-xs font-black text-gray-400 uppercase tracking-[0.4em] mb-2'>Total Amount</p>
                      <p className='text-5xl md:text-6xl font-black font-sans text-brand-dark tracking-tighter leading-none'>₹{breakdown.total}</p>
                    </div>
                    <button 
                      onClick={handleConfirmBooking}
                      disabled={loading}
                      className='w-full md:w-auto py-5 px-12 bg-brand-green text-white rounded-2xl font-black text-base md:text-sm uppercase tracking-widest shadow-xl hover:bg-emerald-600 transition-all disabled:opacity-50 flex items-center justify-center gap-3'
                    >
                      {loading ? 'Processing...' : <><ShoppingBag size={18}/> Confirm & Pay</>}
                    </button>
                 </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: SUCCESS & INVOICE */}
          {step === 'success' && (
            <motion.div key='success' initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className='w-full max-w-3xl mx-auto'>
               
               {/* UI ONLY: Success Message (Hidden on Print) */}
               <div className='print:hidden text-center flex flex-col items-center mb-8'>
                  <div className='w-16 h-16 bg-brand-green/10 rounded-full flex items-center justify-center text-brand-green mx-auto mb-4 border-4 border-brand-green/20 scale-125'>
                     <CheckCircle2 size={32}/>
                  </div>
                  <h2 className='text-3xl md:text-4xl font-black uppercase tracking-tighter mb-2 leading-none text-brand-dark'>Booking <br /><span className='text-brand-green italic font-serif lowercase'>Confirmed!</span></h2>
                  <p className='text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-6 text-center'>A receipt has been sent to {globalInfo.email}</p>
                  
                  <div className='flex flex-wrap justify-center gap-4 w-full'>
                    <button onClick={() => window.print()} className='px-6 py-3 bg-brand-dark text-white rounded-xl font-black text-[11px] uppercase tracking-widest shadow-xl hover:bg-brand-blue transition-all flex items-center justify-center gap-2'><Download size={16}/> Print Invoice</button>
                    <a href={`https://wa.me/918431232860?text=Hi, my booking is confirmed! Order ID: ${bookingRef}, Total: ₹${breakdown.total}`} target='_blank' rel="noreferrer" className='px-6 py-3 bg-[#25D366] text-white rounded-xl font-black text-[11px] uppercase tracking-widest hover:bg-green-600 shadow-xl transition-all flex items-center justify-center gap-2'><MessageCircle size={16}/> Send to WhatsApp</a>
                  </div>
               </div>

               {/* PRINTABLE INVOICE */}
               <div className='bg-white shadow-xl rounded-[2rem] p-6 md:p-10 border border-gray-100 print:shadow-none print:border-none print:p-0 print:m-0 print:rounded-none'>
                  {/* Invoice Header */}
                  <div className='flex flex-col md:flex-row justify-between items-start border-b-2 border-brand-dark pb-6 mb-6'>
                      <div className='mb-4 md:mb-0'>
                          <h3 className='text-2xl font-black text-brand-dark uppercase tracking-tighter'>Mahalakshmi</h3>
                          <p className='text-[9px] font-black text-brand-blue uppercase tracking-[0.4em] mb-2'>Homestay & Experiences</p>
                          <p className='text-[10px] text-gray-500 font-medium leading-relaxed'>Honnavar, Karnataka, India<br/>Phone: +91 8431232860<br/>Email: mahalakshmihost@gmail.com</p>
                      </div>
                      <div className='text-left md:text-right'>
                          <h1 className='text-3xl font-black text-gray-200 uppercase tracking-widest mb-1'>INVOICE</h1>
                          <p className='text-xs font-bold text-brand-dark'>Order No: #{bookingRef}</p>
                          <p className='text-[10px] font-bold text-gray-500 mt-1'>Date: {new Date().toLocaleDateString()}</p>
                          <div className='mt-2 inline-block px-2 py-1 bg-brand-green/10 text-brand-green text-[9px] font-black uppercase tracking-widest rounded-md border border-brand-green/20'>Paid / Confirmed</div>
                      </div>
                  </div>

                  {/* Bill To & Travel Info */}
                  <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
                      <div>
                          <p className='text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2'>Billed To:</p>
                          <p className='font-bold text-base md:text-sm text-brand-dark'>{globalInfo.name}</p>
                          <p className='text-[10px] text-gray-500 mt-1'>{globalInfo.phone}</p>
                          <p className='text-[10px] text-gray-500 mt-1'>{globalInfo.email}</p>
                          <p className='text-[10px] text-gray-500 mt-1'>{globalInfo.origin}</p>
                      </div>
                      <div className='md:text-right'>
                          <p className='text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2'>Travel Details:</p>
                          <p className='font-bold text-base md:text-sm text-brand-dark'>Check-in: {globalInfo.checkIn}</p>
                          {globalInfo.checkOut && <p className='font-bold text-base md:text-sm text-brand-dark mt-1'>Check-out: {globalInfo.checkOut}</p>}
                          <p className='text-[10px] text-gray-500 mt-1'>{globalInfo.guests} Guest(s)</p>
                      </div>
                  </div>

                  {/* Itemized Table */}
                  <div className='mb-6'>
                      <table className='w-full text-left border-collapse'>
                          <thead>
                              <tr className='border-b-2 border-brand-dark/10'>
                                  <th className='py-2 text-[9px] font-black text-gray-400 uppercase tracking-widest'>Description</th>
                                  <th className='py-2 text-[9px] font-black text-gray-400 uppercase tracking-widest text-right'>Amount</th>
                              </tr>
                          </thead>
                          <tbody>
                              {services.homestay && (
                                  <tr className='border-b border-gray-100'>
                                      <td className='py-3'>
                                          <p className='font-bold text-brand-dark text-xs'>Homestay Accommodation</p>
                                          <p className='text-[10px] text-gray-500 mt-1'>{homestay.floor} • {homestay.roomType} • {breakdown.days} Night(s)</p>
                                      </td>
                                      <td className='py-3 font-bold text-brand-dark text-right text-base md:text-sm'>₹{breakdown.homestayCost}</td>
                                  </tr>
                              )}
                              {services.boating && (
                                  <tr className='border-b border-gray-100'>
                                      <td className='py-3'>
                                          <p className='font-bold text-brand-dark text-xs'>Backwater Boating</p>
                                          <p className='text-[10px] text-gray-500 mt-1'>{boating.duration} • Slot: {boating.slot}</p>
                                      </td>
                                      <td className='py-3 font-bold text-brand-dark text-right text-base md:text-sm'>₹{breakdown.boatingCost}</td>
                                  </tr>
                              )}
                              {services.rentalCar && (
                                  <tr className='border-b border-gray-100'>
                                      <td className='py-3'>
                                          <p className='font-bold text-brand-dark text-xs'>Rental Car</p>
                                          <p className='text-[10px] text-gray-500 mt-1'>{CAR_OPTIONS.find(c=>c.id===car.carModel)?.name} • {breakdown.days} Day(s)</p>
                                      </td>
                                      <td className='py-3 font-bold text-brand-dark text-right text-base md:text-sm'>₹{breakdown.carCost}</td>
                                  </tr>
                              )}
                              {breakdown.hasFood && (
                                  <tr className='border-b border-gray-100'>
                                      <td className='py-3'>
                                          <p className='font-bold text-brand-dark text-xs'>Food Order</p>
                                          <p className='text-[10px] text-gray-500 mt-1'>
                                              {Object.entries(foodOrder).map(([id, qty]) => {
                                                 const item = [...FOOD_MENU.veg, ...FOOD_MENU.nonVeg].find(i=>i.id===id);
                                                 return item ? `${qty}x ${item.name}` : '';
                                              }).filter(Boolean).join(', ')}
                                          </p>
                                      </td>
                                      <td className='py-3 font-bold text-brand-dark text-right text-base md:text-sm'>₹{breakdown.foodCost}</td>
                                  </tr>
                              )}
                          </tbody>
                      </table>
                  </div>

                  {/* Grand Total Area */}
                  <div className='flex justify-end mb-8'>
                      <div className='w-full md:w-1/2 bg-gray-50 p-6 rounded-2xl print:p-0 print:bg-transparent'>
                          <div className='flex justify-between items-center mb-2'>
                              <span className='text-xs font-bold text-gray-500'>Subtotal</span>
                              <span className='text-xs font-bold text-brand-dark'>₹{breakdown.total}</span>
                          </div>
                          <div className='flex justify-between items-center mb-4 pb-4 border-b border-gray-200'>
                              <span className='text-xs font-bold text-gray-500'>Taxes & Fees</span>
                              <span className='text-[9px] font-black text-brand-green uppercase tracking-widest'>Included</span>
                          </div>
                          <div className='flex justify-between items-end'>
                              <span className='text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1'>Grand Total</span>
                              <span className='text-3xl font-black text-brand-dark tracking-tighter leading-none'>₹{breakdown.total}</span>
                          </div>
                      </div>
                  </div>

                  {/* Invoice Footer */}
                  <div className='text-center pt-6 border-t border-gray-200'>
                      <p className='text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] mb-1'>Thank you for choosing Mahalakshmi Homestay</p>
                      <p className='text-[8px] font-bold text-gray-400'>This is a computer-generated invoice and does not require a physical signature.</p>
                  </div>
               </div>

               <button onClick={() => { setStep('form'); setAvailability('idle'); }} className='print:hidden mt-8 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-brand-blue transition-colors text-center w-full'>Start New Booking</button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Booking;