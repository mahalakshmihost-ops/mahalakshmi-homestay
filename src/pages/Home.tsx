import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Waves, Mountain, Sun, MapPin } from 'lucide-react';

const TiltCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set( (e.clientX - rect.left) / rect.width - 0.5 );
    y.set( (e.clientY - rect.top) / rect.height - 0.5 );
  };

  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ rotateY, rotateX, transformStyle: "preserve-3d" }} className={`relative perspective-2000 ${className || ''}`}>
      {children}
    </motion.div>
  );
};

const backgroundImages = [
  'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=2000', // Backwater
  'https://images.unsplash.com/photo-1615568114674-e3fb63301323?auto=format&fit=crop&q=80&w=2000', // Eco Beach
  'https://images.unsplash.com/photo-1543888350-9304a080baaa?auto=format&fit=crop&q=80&w=2000'  // Railway Bridge
];

const Home: React.FC = () => {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % backgroundImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as any } }
  };

  return (
    <div className='overflow-hidden text-left bg-brand-sand'>
      {/* Hero Section with Cinematic Background */}
      <section className='relative min-h-screen flex items-center justify-center text-center overflow-hidden perspective-2000 pt-24'>
        <div className='absolute inset-0 z-0 bg-brand-dark'>
          <AnimatePresence mode='sync'>
            <motion.img 
              key={currentImg}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
              src={backgroundImages[currentImg]} 
              className='absolute inset-0 w-full h-full object-cover' 
              alt='Honnavar Landscape' 
            />
          </AnimatePresence>
          <div className='absolute inset-0 bg-gradient-to-b from-brand-dark/70 via-brand-blue/30 to-brand-moss/80 z-10 backdrop-blur-[2px]'></div>
        </div>
        
        <div className='relative z-20 text-center px-6 max-w-6xl preserve-3d py-20 mt-10'>
          <motion.div initial='hidden' animate='show' variants={containerVariants}>
            <motion.span variants={itemVariants} className='inline-flex items-center gap-3 px-8 py-3 bg-white/10 backdrop-blur-xl rounded-full text-white text-[11px] font-black uppercase tracking-[0.5em] mb-10 border border-white/20 shadow-2xl'>
              <MapPin size={16} className='text-brand-orange'/> Honnavar, Karnataka
            </motion.span>
            
            <motion.h1 variants={itemVariants} className='text-5xl sm:text-7xl md:text-[9rem] font-black text-white leading-[0.9] mb-8 drop-shadow-2xl uppercase tracking-tighter'>
              Coastal <br />
              <span className='text-brand-orange italic font-serif lowercase tracking-normal drop-shadow-xl block mt-2'>Paradise</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className='text-xl md:text-3xl text-white/90 mb-12 max-w-3xl mx-auto drop-shadow-lg font-medium'>
              Dive into the vibrant fusion of the Arabian Sea and the lush Western Ghats.
            </motion.p>
            
            <motion.div variants={itemVariants} className='flex flex-col sm:flex-row gap-6 justify-center'>
              <motion.a whileHover={{ scale: 1.05 }} href='/booking' className='bg-brand-orange text-white text-lg px-12 py-5 rounded-full font-black uppercase tracking-widest shadow-2xl hover:bg-white hover:text-brand-orange transition-colors'>Book Your Escape</motion.a>
              <motion.a whileHover={{ scale: 1.05 }} href='https://wa.me/918431232860' className='bg-white/10 backdrop-blur-md border border-white/30 text-white text-lg px-12 py-5 rounded-full font-black uppercase tracking-widest shadow-2xl hover:bg-white/20 transition-colors'>WhatsApp Booking</motion.a>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Animated wave bottom divider */}
        <div className="absolute bottom-0 w-full overflow-hidden leading-none z-20">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[100px]">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,120.47,187.4,113.6,233.19,108.06,279.7,92.1,321.39,56.44Z" className="fill-brand-sand"></path>
            </svg>
        </div>
      </section>

      {/* Places to Visit Section */}
      <section className='py-32 px-6 relative bg-brand-sand'>
        <div className='max-w-[90rem] mx-auto'>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='text-center mb-24'
          >
             <span className='text-brand-orange font-black uppercase tracking-[0.6em] text-[10px] mb-4 block'>Honnavar's Treasures</span>
             <h2 className='text-5xl md:text-7xl font-black uppercase tracking-tighter text-brand-dark'>Places to <span className='text-brand-orange italic font-serif lowercase tracking-normal'>Visit</span></h2>
          </motion.div>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-10'>
            {[
              {
                title: "Kasarkod Eco Beach",
                desc: "Blue Flag certified beach with golden sands and crystal clear waters. A model for sustainable coastal tourism.",
                img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000",
                color: "bg-brand-blue"
              },
              {
                title: "Colonel Pillar Hill",
                desc: "A historic hill offering panoramic views of the Sharavathi River and the sea. Perfect for sunset treks.",
                img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000",
                color: "bg-brand-orange"
              },
              {
                title: "Basavaraj Durga Island",
                desc: "An island fortress in the Arabian Sea, housing ancient ruins and a historic temple. Accessible by boat.",
                img: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=1000",
                color: "bg-brand-teal"
              },
              {
                title: "Sharavathi Kandla Mangrove",
                desc: "Navigate through serene mangrove forests on a scenic wooden boardwalk over the backwaters.",
                img: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&q=80&w=1000",
                color: "bg-brand-moss"
              },
              {
                title: "Apsarakonda Waterfalls",
                desc: "Celestial waterfalls cascading into the sea, featuring natural caves and a breathtaking garden viewpoint.",
                img: "https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=1000",
                color: "bg-brand-green"
              },
              {
                title: "Shri Karikaana Parameshwari",
                desc: "An ancient forest temple dedicated to Goddess Parameshwari, nestled deep within the lush Western Ghats.",
                img: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&q=80&w=1000",
                color: "bg-brand-dark"
              }
            ].map((place, i) => (
              <TiltCard key={i} className='h-[450px]'>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className='w-full h-full rounded-[3rem] overflow-hidden relative group preserve-3d shadow-2xl'
                >
                  <img src={place.img} alt={place.title} className='absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125' />
                  <div className={`absolute inset-0 opacity-40 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60 ${place.color}`}></div>
                  <div className='absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/30 to-transparent p-10 flex flex-col justify-end text-left transition-all duration-500'>
                    <div style={{ transform: "translateZ(50px)" }} className='transition-transform duration-500 group-hover:-translate-y-4'>
                      <div className='flex items-center gap-3 mb-4'>
                        <div className={`p-2 rounded-full text-white ${place.color}`}><MapPin size={16}/></div>
                        <span className='text-[10px] font-black text-white uppercase tracking-widest'>Explore</span>
                      </div>
                      <h3 className='text-3xl font-black text-white uppercase tracking-tighter mb-4 leading-none'>{place.title}</h3>
                      <p className='text-white/80 font-medium text-xs leading-relaxed opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500'>{place.desc}</p>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Features Section */}
      <section className='py-32 px-6 relative overflow-hidden'>
        <div className='absolute top-0 right-0 w-[800px] h-[800px] bg-brand-teal/10 rounded-full blur-[120px] -z-10'></div>
        <div className='absolute bottom-0 left-0 w-[800px] h-[800px] bg-brand-green/10 rounded-full blur-[120px] -z-10'></div>
        
        <div className='max-w-7xl mx-auto text-left relative z-10'>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='text-center mb-24'
          >
             <span className='text-brand-orange font-black uppercase tracking-[0.6em] text-[10px] mb-4 block'>Discover Our Worlds</span>
             <h2 className='text-5xl md:text-7xl font-black uppercase tracking-tighter text-brand-dark'>Vibrant <span className='text-brand-moss italic font-serif lowercase tracking-normal'>Experiences</span></h2>
          </motion.div>

          <div className='grid md:grid-cols-3 gap-12'>
            {[{
                icon: <Waves size={40} className='text-white'/>, 
                title: 'Coastal Serenity', 
                desc: 'Glide through emerald backwaters. A pure aquatic escape.',
                bg: 'coastal-gradient',
                delay: 0
              },
              {
                icon: <Mountain size={40} className='text-white'/>, 
                title: 'Highland Retreat', 
                desc: 'Breathe the crisp air of the Western Ghats from our elevated stay.',
                bg: 'highland-gradient',
                delay: 0.2
              },
              {
                icon: <Sun size={40} className='text-white'/>, 
                title: 'Vibrant Culture', 
                desc: 'Taste the fiery orange sunsets and authentic local coastal cuisine.',
                bg: 'bg-gradient-to-br from-brand-orange to-red-500',
                delay: 0.4
              }
            ].map((item, i) => (
              <TiltCard key={i} className='h-full'>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: item.delay, type: 'spring', stiffness: 100 }}
                  className={`p-10 rounded-[3rem] text-white shadow-2xl h-full flex flex-col justify-between relative overflow-hidden group ${item.bg} preserve-3d`}
                >
                  <div className='absolute -right-10 -top-10 opacity-10 scale-[2] group-hover:rotate-12 transition-transform duration-700'>
                    {item.icon}
                  </div>
                  <div style={{ transform: "translateZ(40px)" }}>
                     <div className='w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 shadow-inner'>
                       {item.icon}
                     </div>
                     <h3 className='text-3xl font-black mb-4 uppercase tracking-tighter'>{item.title}</h3>
                     <p className='text-white/90 leading-relaxed font-medium text-lg'>{item.desc}</p>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

