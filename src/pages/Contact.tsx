import React from 'react';
import { Phone, MessageCircle, Camera, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className='pt-32 pb-20 px-6'>
      <section className='max-w-7xl mx-auto text-left'>
        <div className='text-left mb-20'>
          <span className='text-brand-orange font-black uppercase tracking-[0.6em] text-[10px] mb-4 block'>Connection Hub</span>
          <h1 className='text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter uppercase text-left'>Get In <br /><span className='text-brand-orange italic font-serif lowercase tracking-normal text-left'>Touch</span></h1>
          <p className='text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed text-center'>Plan your perfect Honnavar escape. Our team is here to assist with your bookings and inquiries.</p>
        </div>
        <div className='grid lg:grid-cols-2 gap-20 items-start text-left'>
           <div className='luxury-card p-12 md:p-20 text-left bg-white text-left'>
              <h2 className='text-3xl font-black mb-10 uppercase tracking-tighter text-left'>Send a Message</h2>
              <form className='space-y-8 text-left'>
                 <div className='grid sm:grid-cols-2 gap-8 text-left'>
                    <input type='text' className='w-full p-5 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all font-bold text-left' placeholder='Full Name'/>
                    <input type='email' className='w-full p-5 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all font-bold text-left' placeholder='Email Address'/>
                 </div>
                 <input type='tel' className='w-full p-5 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all font-bold text-left' placeholder='Phone Number'/>
                 <textarea className='w-full p-8 bg-gray-50 rounded-3xl outline-none focus:ring-2 focus:ring-brand-orange/20 transition-all font-bold h-48 resize-none text-left' placeholder='How can we help?'></textarea>
                 <button className='w-full py-6 bg-brand-dark text-white rounded-3xl font-black text-xs uppercase tracking-[0.4em] shadow-2xl hover:bg-brand-orange transition-all flex items-center justify-center gap-4 text-center'>
                    <Send size={18}/> Send Inquiry
                 </button>
              </form>
           </div>
           <div className='space-y-10 text-left'>
              <div className='grid sm:grid-cols-2 gap-8 text-left'>
                 <a href='tel:8431232860' className='luxury-card p-10 text-left group hover:bg-brand-blue hover:text-white transition-all text-left'>
                    <Phone className='text-brand-blue group-hover:text-white mb-6 transition-colors text-left' size={32}/>
                    <h3 className='font-black uppercase tracking-widest text-xs mb-2 text-left'>Direct Line</h3>
                    <p className='text-xl font-black tracking-widest text-left'>8431232860</p>
                 </a>
                 <a href='https://wa.me/918431232860' target='_blank' className='luxury-card p-10 text-left group hover:bg-[#25D366] hover:text-white transition-all text-left'>
                    <MessageCircle className='text-[#25D366] group-hover:text-white mb-6 transition-colors text-left' size={32}/>
                    <h3 className='font-black uppercase tracking-widest text-xs mb-2 text-left'>WhatsApp</h3>
                    <p className='text-xl font-black tracking-widest text-left'>8431232860</p>
                 </a>
                 <a href='https://www.instagram.com/mahalakshmi_homestay/' target='_blank' className='luxury-card p-10 text-left group hover:bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 hover:text-white transition-all text-left'>
                    <Camera className='text-purple-500 group-hover:text-white mb-6 transition-colors text-left' size={32}/>
                    <h3 className='font-black uppercase tracking-widest text-xs mb-2 text-left'>Instagram</h3>
                    <p className='text-xl font-black tracking-widest uppercase text-left'>@mahalakshmi</p>
                 </a>
                 <a href='https://share.google/KOvwpqR1XaF4loNMz' target='_blank' className='luxury-card p-10 text-left group hover:bg-brand-orange hover:text-white transition-all text-left'>
                    <MapPin className='text-brand-orange group-hover:text-white mb-6 transition-colors text-left' size={32}/>
                    <h3 className='font-black uppercase tracking-widest text-xs mb-2 text-left'>Navigation</h3>
                    <p className='text-xl font-black tracking-widest uppercase text-left'>Find Us</p>
                 </a>
              </div>
              <div className='luxury-card bg-brand-dark p-2 overflow-hidden h-[340px] grayscale hover:grayscale-0 transition-all text-left'>
                 <iframe src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3866.567086884617!2d74.44426!3d14.27787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDE2JzQwLjMiTiA3NMKwMjYnMzkuMyJF!5e0!3m2!1sen!2sin!4v1622548000000!5m2!1sen!2sin' width='100%' height='100%' style={{ border: 0 }} allowFullScreen={false} loading='lazy' className='rounded-[2.5rem] text-left'></iframe>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;