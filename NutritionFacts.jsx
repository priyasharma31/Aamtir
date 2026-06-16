import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Shield, Sparkles, Activity, Apple, Flame } from 'lucide-react';

const nutrients = [
  {
    id: 'vitc',
    name: 'Vitamin C',
    amount: '120mg',
    percentage: '133%',
    fillValue: 100, // percentage for SVG liquid fill
    icon: Shield,
    benefit: 'A powerful essential antioxidant that reinforces the natural immune system, promotes cellular rejuvenation, and aids in iron absorption.',
    color: 'from-orange-500/20 to-mango-400/20 text-orange-600 border-orange-200',
    liquidColor: 'url(#orange-liquid-grad)',
  },
  {
    id: 'vita',
    name: 'Vitamin A',
    amount: '450mcg',
    percentage: '50%',
    fillValue: 50,
    icon: Eye,
    benefit: 'Crucial for maintaining optimal eye health, support vision in dim light, and promotes robust skin tissue regeneration.',
    color: 'from-amber-500/20 to-mango-300/20 text-amber-600 border-amber-200',
    liquidColor: 'url(#yellow-liquid-grad)',
  },
  {
    id: 'fiber',
    name: 'Dietary Fiber',
    amount: '4.2g',
    percentage: '15%',
    fillValue: 25,
    icon: Apple,
    benefit: 'Supports active digestion, aids in stabilizing blood sugar levels, and provides steady, clean slow-burn energy.',
    color: 'from-forest-500/20 to-forest-300/20 text-forest-600 border-forest-200',
    liquidColor: 'url(#green-liquid-grad)',
  },
  {
    id: 'potassium',
    name: 'Potassium',
    amount: '320mg',
    percentage: '9%',
    fillValue: 15,
    icon: Activity,
    benefit: 'An essential electrolyte supporting cardiovascular heart health, healthy blood pressure levels, and active muscle recovery.',
    color: 'from-blue-500/20 to-blue-300/20 text-blue-600 border-blue-200',
    liquidColor: 'url(#blue-liquid-grad)',
  },
  {
    id: 'calories',
    name: 'Natural Sugars',
    amount: '23g',
    percentage: '8%',
    fillValue: 10,
    icon: Flame,
    benefit: '100% natural organic fructose sourced directly from pure fruit. Provides clean metabolic energy with zero crashing.',
    color: 'from-red-500/20 to-red-300/20 text-red-600 border-red-200',
    liquidColor: 'url(#red-liquid-grad)',
  },
];

export default function NutritionFacts() {
  const [activeNutrient, setActiveNutrient] = useState(nutrients[0]);

  return (
    <section id="nutrition" className="py-32 bg-cream-50 relative overflow-hidden">
      {/* Background ambient radial glows */}
      <div className="absolute top-[30%] left-[-10%] w-[500px] h-[500px] bg-mango-200/20 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-forest-200/15 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="w-[92%] max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-xs font-bold uppercase tracking-widest text-forest-600 bg-forest-100/60 py-1 px-4 rounded-full inline-block"
          >
            Nutrition Lab
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-bronze-900 leading-[1.15]"
          >
            Sip on Wholesome, <br />
            <span className="text-gradient-mango font-black">Nutritional Powerhouses</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-base sm:text-lg text-bronze-600 max-w-xl mx-auto leading-relaxed font-light"
          >
            Aamrit is packed with organic goodness. Click on any nutrient below to view details and watch the bottle fill.
          </motion.p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Dynamic Interactive Liquid SVG Bottle */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-8">
            <div className="relative p-8 rounded-[2.5rem] bg-white border border-cream-200/80 shadow-md glass-panel flex items-center justify-center min-h-[380px] w-full max-w-sm">
              
              {/* SVG Gradient Definitions */}
              <svg className="absolute w-0 h-0">
                <defs>
                  <linearGradient id="orange-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFA629" />
                    <stop offset="100%" stopColor="#EC7A08" />
                  </linearGradient>
                  <linearGradient id="yellow-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFE1A5" />
                    <stop offset="100%" stopColor="#FF9500" />
                  </linearGradient>
                  <linearGradient id="green-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#94C3A1" />
                    <stop offset="100%" stopColor="#3D7D4F" />
                  </linearGradient>
                  <linearGradient id="blue-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#93C5FD" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                  <linearGradient id="red-liquid-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FCA5A5" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                  <clipPath id="bottle-clip-path">
                    {/* Inner clip path of the bottle glass contour */}
                    <path d="M38 18 C38 15, 62 15, 62 18 L62 55 C62 65, 82 82, 82 105 L82 280 C82 292, 18 292, 18 280 L18 105 C18 82, 38 65, 38 55 Z" />
                  </clipPath>
                </defs>
              </svg>

              {/* Dynamic Bottle Graphic */}
              <div className="relative">
                <svg viewBox="0 0 100 300" className="w-44 h-96 drop-shadow-[0_20px_45px_rgba(44,27,15,0.15)] relative z-10">
                  {/* Glass Bottle Back shading */}
                  <path
                    d="M38 18 C38 15, 62 15, 62 18 L62 55 C62 65, 82 82, 82 105 L82 280 C82 292, 18 292, 18 280 L18 105 C18 82, 38 65, 38 55 Z"
                    fill="#FFFFFF"
                    stroke="#EADBB8"
                    strokeWidth="1.5"
                    opacity="0.8"
                  />

                  {/* Animated Liquid level block (clipped to bottle interior) */}
                  <g clipPath="url(#bottle-clip-path)">
                    <motion.rect
                      x="0"
                      y="0"
                      width="100"
                      height="300"
                      fill={activeNutrient.liquidColor}
                      initial={{ y: 290 }}
                      animate={{ y: 290 - (activeNutrient.fillValue * 2.1) }} // dynamic fill height
                      transition={{ type: 'spring', stiffness: 55, damping: 14 }}
                    />
                  </g>
                  
                  {/* Glass Bottle Outer Main Stroke */}
                  <path
                    d="M38 18 C38 15, 62 15, 62 18 L62 55 C62 65, 82 82, 82 105 L82 280 C82 292, 18 292, 18 280 L18 105 C18 82, 38 65, 38 55 Z"
                    fill="none"
                    stroke="#2C1B0F"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Bottle highlights */}
                  <path d="M24 115 L24 265" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.45" />
                  <path d="M76 130 L76 255" stroke="#2C1B0F" strokeWidth="0.8" strokeLinecap="round" opacity="0.15" />
                </svg>
                
                {/* Floating percentage text */}
                <div className="absolute top-[60%] left-1/2 -translate-x-1/2 text-center z-20 pointer-events-none">
                  <motion.span
                    key={activeNutrient.percentage}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="font-serif text-3xl font-extrabold text-bronze-900 block"
                  >
                    {activeNutrient.percentage}
                  </motion.span>
                  <span className="font-display text-[9px] font-bold text-bronze-600 uppercase tracking-widest block">
                    Daily Value
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Right: Interactive Grid & Content Explanations */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            
            {/* Grid selector buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {nutrients.map((nutrient) => {
                const NutrientIcon = nutrient.icon;
                const isActive = activeNutrient.id === nutrient.id;
                
                return (
                  <motion.button
                    key={nutrient.id}
                    onClick={() => setActiveNutrient(nutrient)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`p-5 rounded-2xl border text-left transition-all duration-300 relative ${
                      isActive
                        ? 'bg-white border-mango-500 shadow-md ring-4 ring-mango-400/10'
                        : 'bg-white/60 border-cream-200/80 hover:bg-white hover:border-cream-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`p-2 rounded-xl bg-gradient-to-br ${nutrient.color} border border-transparent`}>
                        <NutrientIcon size={18} />
                      </div>
                      <span className="font-display text-[10px] font-bold text-bronze-500 uppercase tracking-wider">
                        {nutrient.percentage} DV
                      </span>
                    </div>
                    <h4 className="font-serif text-lg font-bold text-bronze-900">
                      {nutrient.name}
                    </h4>
                    <p className="font-display text-sm font-bold text-mango-600 mt-0.5">
                      {nutrient.amount}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            {/* Active Nutrient Description Box */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNutrient.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="p-8 sm:p-10 rounded-3xl border border-cream-200/60 bg-white/80 glass-panel shadow-sm flex flex-col sm:flex-row items-start sm:items-center space-y-6 sm:space-y-0 sm:space-x-8"
                >
                  <div className={`p-5 rounded-2xl bg-gradient-to-br ${activeNutrient.color} flex-shrink-0 self-start sm:self-auto shadow-sm`}>
                    <activeNutrient.icon size={36} />
                  </div>
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-serif text-2xl font-bold text-bronze-900">
                        {activeNutrient.name}
                      </h3>
                      <span className="font-display text-xs font-semibold text-forest-600 bg-forest-50 border border-forest-100 py-0.5 px-3 rounded-full">
                        {activeNutrient.amount} per serving ({activeNutrient.percentage} DV)
                      </span>
                    </div>
                    <p className="font-display text-sm sm:text-base text-bronze-700 leading-relaxed font-light">
                      {activeNutrient.benefit}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
