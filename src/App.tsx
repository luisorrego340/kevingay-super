/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Sparkles, 
  Rainbow, 
  Palette, 
  Music, 
  Star, 
  Crown,
  Camera,
  Coffee,
  HeartIcon,
  Smile
} from 'lucide-react';
import { useState, useEffect } from 'react';

const COLORS = [
  'text-red-500',
  'text-orange-500',
  'text-yellow-400',
  'text-green-500',
  'text-blue-500',
  'text-purple-600'
];

export default function App() {
  const [isSparkling, setIsSparkling] = useState(false);
  const [currentHeaderColor, setCurrentHeaderColor] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeaderColor((prev) => (prev + 1) % COLORS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const triggerSparkles = () => {
    setIsSparkling(true);
    setTimeout(() => setIsSparkling(false), 3000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 overflow-hidden selection:bg-pink-500 selection:text-white">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-pink-600/20 blur-[120px] rounded-full animate-pulse delay-1000" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-600/10 blur-[100px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-zinc-950/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-pink-500/20">
              <Crown size={20} className="group-hover:rotate-12 transition-transform" />
            </div>
            <span className={`font-bold text-xl tracking-tight transition-colors duration-1000 ${COLORS[currentHeaderColor]}`}>
              KR
            </span>
          </motion.div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/50">
            {['Inicio', 'Sobre Mi', 'Galeria', 'Contacto'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(' ', '')}`}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {item}
              </a>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={triggerSparkles}
            className="px-5 py-2.5 rounded-full bg-white text-black text-sm font-bold shadow-xl shadow-white/10 hover:shadow-white/20 transition-all flex items-center gap-2"
          >
            <Sparkles size={16} className="text-pink-500" />
            Ser Fabuloso
          </motion.button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-400 text-xs font-bold uppercase tracking-widest mb-6">
            Bienvenido al Mundo KR
          </span>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 leading-none">
            <span className="block text-white">KEVIN</span>
            <span className="block text-rainbow">RAMIREZ</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-10">
            Dedicado a vivir la vida con <span className="text-white font-semibold italic">color</span>, 
            <span className="text-white font-semibold italic"> pasiÃ³n</span> y un toque de 
            <span className="text-white font-semibold italic"> magia</span>. 
            Creyente del amor libre y la autenticidad total.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold shadow-lg shadow-purple-500/20 text-lg"
            >
              Explorar Orgullo
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold backdrop-blur-sm transition-colors hover:bg-white/10 text-lg"
            >
              Conectar
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Icons Decotation */}
        <div className="absolute top-20 right-10 animate-bounce delay-700 opacity-20">
          <Rainbow size={80} className="text-orange-400" />
        </div>
        <div className="absolute top-40 left-10 animate-pulse opacity-20">
          <Heart size={60} className="text-pink-500" fill="currentColor" />
        </div>
        <div className="absolute bottom-20 left-1/4 animate-bounce opacity-20">
          <Star size={40} className="text-yellow-400" fill="currentColor" />
        </div>
      </header>

      {/* Marquee Section */}
      <div className="bg-white text-black py-4 overflow-hidden whitespace-nowrap border-y border-white/10">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="inline-block"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-2xl font-black italic mx-8">
              PRIDE â¢ AMOR â¢ LIBERTAD â¢ KEVIN RAMIREZ â¢ AUTENTICIDAD â¢
            </span>
          ))}
        </motion.div>
      </div>

      {/* Bio / Stats Section */}
      <section id="sobremi" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Palette, title: "Estilo", color: "bg-pink-500", text: "Vibrante, audaz y siempre a la vanguardia." },
            { icon: Music, title: "Ritmo", color: "bg-purple-500", text: "Viviendo cada dÃa como si fuera un festival de mÃºsica." },
            { icon: HeartIcon, title: "Amor", color: "bg-blue-500", text: "Celebrando el amor en todas sus hermosas formas." }
          ].map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-white/10 transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl ${card.color} flex items-center justify-center text-white mb-6 shadow-xl`}>
                <card.icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">{card.title}</h3>
              <p className="text-white/50 leading-relaxed">{card.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Feature - "La Sala del Orgullo" */}
      <section className="py-20 px-6 relative">
        <div className="max-w-7xl mx-auto rounded-[3rem] bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-blue-500/20 border border-white/10 p-12 overflow-hidden relative">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black text-white mb-6 leading-tight">Viviendo a Todo <br /><span className="text-rainbow italic">ARCOIRIS</span></h2>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                "Ser uno mismo es el mayor acto de valentÃa en un mundo que intenta constantemente que seas otra persona. Mi viaje con Kevin Ramirez se trata de reclamar ese espacio con alegrÃa."
              </p>
              <div className="space-y-4">
                {[
                  "Orgullo sin disculpas",
                  "Comunidad y Apoyo",
                  "Creatividad Infinita"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-white font-medium">
                    <div className="w-6 h-6 rounded-full bg-pink-500 flex items-center justify-center">
                      <Star size={12} fill="white" />
                    </div>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 rounded-3xl rotate-3 scale-95 opacity-20" />
              <img 
                src="https://images.unsplash.com/photo-1541178735423-47ce640d89b2?q=80&w=2670&auto=format&fit=crop" 
                alt="Pride Vibes" 
                className="w-full h-full object-cover rounded-3xl shadow-2xl relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 p-6 bg-white rounded-3xl shadow-2xl z-20 hidden md:block">
                <Smile size={48} className="text-pink-500" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-white mb-2">Vibras KR</h2>
            <p className="text-white/40">Momentos capturados en puro color.</p>
          </div>
          <button className="text-pink-400 font-bold hover:text-pink-300 transition-colors flex items-center gap-2">
            Ver MÃ¡s <Sparkles size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1533038590840-1cde6e668a91?q=80&w=2574&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1574634534894-89d7576c8259?q=80&w=2600&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1541178735423-47ce640d89b2?q=80&w=2670&auto=format&fit=crop"
          ].map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/5"
            >
              <img 
                src={img} 
                alt={`Gallery ${i}`} 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div>
            <h2 className="text-3xl font-black text-rainbow mb-4">KEVIN RAMIREZ</h2>
            <p className="text-white/30 text-sm max-w-sm">
              DiseÃ±ado con amor y mucho orgullo para celebrar la identidad Ãºnica de Kevin Ramirez. Â© 2024 KR World.
            </p>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-pink-500 transition-all cursor-pointer">
              <Camera size={20} />
            </div>
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-purple-500 transition-all cursor-pointer">
              <Coffee size={20} />
            </div>
          </div>
        </div>
      </footer>

      {/* Sparkles Overlay */}
      <AnimatePresence>
        {isSparkling && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center"
          >
            {[...Array(30)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: 0, 
                  y: 0, 
                  scale: 0,
                  rotate: 0 
                }}
                animate={{ 
                  x: (Math.random() - 0.5) * window.innerWidth, 
                  y: (Math.random() - 0.5) * window.innerHeight,
                  scale: [0, 1.5, 0],
                  rotate: Math.random() * 360 
                }}
                transition={{ 
                  duration: 2 + Math.random(), 
                  ease: "easeOut" 
                }}
                className="absolute"
                style={{ color: i % 2 === 0 ? '#ff0080' : '#7928ca' }}
              >
                <Sparkles size={24 + Math.random() * 24} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
