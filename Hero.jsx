import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const width = window.innerWidth;
    const height = window.innerHeight;
    // Calculate distance from center (normalized between -1 and 1)
    const x = (clientX - width / 2) / (width / 2);
    const y = (clientY - height / 2) / (height / 2);
    setMousePos({ x: x * 15, y: y * 15 }); // 15px max movement
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-cream-50 bg-grid-pattern pt-32 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Premium Ambient Glows */}
      <div className="absolute top-[15%] left-[50%] -translate-x-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-mango-300/30 via-mango-500/15 to-transparent rounded-full filter blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-forest-200/20 rounded-full filter blur-[90px] pointer-events-none" />
      <div className="absolute top-[20%] right-[5%] w-[350px] h-[350px] bg-mango-200/25 rounded-full filter blur-[100px] pointer-events-none" />

      {/* Floating Ambient Golden Light Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-mango-300/40"
            style={{
              width: Math.random() * 8 + 4,
              height: Math.random() * 8 + 4,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              filter: 'blur(1px)',
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 8 + Math.random() * 7,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="w-[92%] max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Side: Editorial Typography & Copy */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-10">
          
          {/* Subheader Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="inline-flex items-center space-x-2 bg-cream-200/50 border border-cream-300/70 py-1.5 px-4 rounded-full"
          >
            <span className="w-2 h-2 rounded-full bg-forest-500 animate-pulse" />
            <span className="font-display text-xs font-bold uppercase tracking-wider text-bronze-800">
              100% Pure Alphonso Nectar
            </span>
          </motion.div>

          {/* Luxury Headings */}
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] text-bronze-900 tracking-tight"
            >
              Nectar of the <br />
              <span className="text-gradient-mango font-black drop-shadow-[0_2px_8px_rgba(255,149,0,0.1)]">
                Divine Mangoes
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-base sm:text-lg md:text-xl text-bronze-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Sourced from the sun-drenched coastal orchards of Ratnagiri, Aamrit delivers the velvety richness of pure, unadulterated luxury.
            </motion.p>
          </div>

          {/* Interactive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a
              href="#flavors"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-mango-500 to-mango-600 hover:from-mango-600 hover:to-mango-700 text-white font-display font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 active:translate-y-0"
            >
              <span>Explore The Blends</span>
              <ArrowRight size={18} />
            </a>
            <a
              href="#journey"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white hover:bg-cream-100 text-bronze-900 border border-cream-200 font-display font-semibold py-4 px-8 rounded-full shadow-sm hover:shadow-md transition-all transform hover:-translate-y-1 active:translate-y-0"
            >
              <span>Our Story</span>
            </a>
          </motion.div>

          {/* Premium Micro-Features Panel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="pt-8 border-t border-cream-200/80 grid grid-cols-3 gap-6 text-center lg:text-left"
          >
            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-3 group cursor-default">
              <div className="p-2.5 rounded-xl bg-mango-100 text-mango-600 group-hover:scale-110 transition-transform">
                <Leaf size={18} />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-bronze-900">100% Organic</h4>
                <p className="font-display text-xs text-bronze-500">Zero pesticides</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-3 group cursor-default">
              <div className="p-2.5 rounded-xl bg-forest-100 text-forest-600 group-hover:scale-110 transition-transform">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-bronze-900">Cold Pressed</h4>
                <p className="font-display text-xs text-bronze-500">Flavor preserved</p>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-2 lg:space-y-0 lg:space-x-3 group cursor-default">
              <div className="p-2.5 rounded-xl bg-orange-100 text-orange-600 group-hover:scale-110 transition-transform">
                <Zap size={18} />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-bronze-900">Zero Sugar</h4>
                <p className="font-display text-xs text-bronze-500">Naturally sweet</p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Right Side: Interactive Bottle, Splash Waves, Parallax Leaves */}
        <div className="lg:col-span-6 flex items-center justify-center relative min-h-[500px]">
          
          {/* Animated concentric rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] border border-dashed border-mango-300/40 rounded-full flex items-center justify-center pointer-events-none"
          >
            <div className="w-[320px] h-[320px] sm:w-[400px] sm:h-[400px] border border-dashed border-forest-300/30 rounded-full flex items-center justify-center">
              <div className="w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] bg-gradient-to-r from-mango-400/5 to-orange-400/5 rounded-full filter blur-md" />
            </div>
          </motion.div>

          {/* Interactive Parallax Leaf Elements */}
          <motion.div
            style={{ x: mousePos.x * -0.5, y: mousePos.y * -0.5 }}
            className="absolute top-10 left-12 sm:left-24 text-forest-500 drop-shadow-md z-20 pointer-events-none"
          >
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Leaf size={46} className="fill-forest-400/10 rotate-45" />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ x: mousePos.x * 0.8, y: mousePos.y * 0.8 }}
            className="absolute bottom-12 right-12 sm:right-24 text-mango-500 drop-shadow-md z-20 pointer-events-none"
          >
            <motion.div
              animate={{ y: [0, 16, 0], rotate: [0, -6, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Leaf size={34} className="fill-mango-400/10 -rotate-12" />
            </motion.div>
          </motion.div>

          {/* Floating Mango Accents */}
          <motion.div
            style={{ x: mousePos.x * 0.4, y: mousePos.y * -0.4 }}
            className="absolute top-[30%] right-8 text-4xl filter drop-shadow-xl z-20 pointer-events-none"
          >
            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              🥭
            </motion.div>
          </motion.div>

          <motion.div
            style={{ x: mousePos.x * -0.3, y: mousePos.y * 0.3 }}
            className="absolute bottom-[28%] left-8 text-3xl filter drop-shadow-xl z-20 pointer-events-none"
          >
            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              🥭
            </motion.div>
          </motion.div>

          {/* Central Golden Glow behind the bottle */}
          <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] bg-radial-gradient from-mango-500/25 to-transparent rounded-full filter blur-[40px] pointer-events-none animate-pulse" />

          {/* Interactive 3D Bottle Wrapper */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 60 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 50, damping: 12, delay: 0.2 }}
            style={{
              x: mousePos.x * 1.2,
              y: mousePos.y * 1.2,
              rotateY: mousePos.x * 0.5,
              rotateX: mousePos.y * -0.5,
              transformStyle: 'preserve-3d',
            }}
            className="relative z-10 w-[240px] sm:w-[320px] h-auto drop-shadow-[0_25px_60px_rgba(236,122,8,0.35)] select-none cursor-pointer"
            whileHover={{ scale: 1.03 }}
          >
            <img
              src="/images/hero_bottle.png"
              alt="Aamrit Mango Juice Bottle"
              className="w-full h-auto object-contain animate-float"
            />
          </motion.div>

        </div>

      </div>

      {/* Modern Scroll Down Mouse Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 pointer-events-none z-10">
        <span className="font-display text-[10px] font-bold uppercase tracking-widest text-bronze-500">
          Scroll Down
        </span>
        <div className="w-5 h-9 rounded-full border-2 border-bronze-400 p-1 flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1.5 h-2.5 rounded-full bg-mango-500"
          />
        </div>
      </div>
    </section>
  );
}
