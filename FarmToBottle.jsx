import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Shovel, Zap, ShieldCheck, GlassWater } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Shovel,
    title: 'Handpicked Alphonso',
    subtitle: 'Sustainably Harvested',
    description: 'Our farmers selectively pick only fully ripe, premium Alphonso mangoes from sun-drenched coastal orchards in Ratnagiri. Each fruit undergoes rigorous inspection.',
  },
  {
    number: '02',
    icon: Zap,
    title: 'Cold-Pressed Extraction',
    subtitle: 'Gently Processed',
    description: 'We extract pulp slowly at low temperatures to completely prevent friction oxidation. This locks in the authentic aroma, rich color, and dietary fibers.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Flash Pasteurization',
    subtitle: 'Nutrients Preserved',
    description: 'Using high-precision, short-duration heat treatment, we secure shelf stability and remove pathogens while keeping vitamins and live enzymes intact.',
  },
  {
    number: '04',
    icon: GlassWater,
    title: 'Sustainable Bottling',
    subtitle: 'Eco-Friendly Glass',
    description: 'Aamrit is bottled immediately under vacuum seal in clean recyclable amber glass. This safeguards the juice from light oxidation and locks in pure freshness.',
  },
];

export default function FarmToBottle() {
  const containerRef = useRef(null);
  
  // Track scroll progress of this timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section id="journey" ref={containerRef} className="relative py-32 bg-cream-50 overflow-hidden">
      
      {/* Background Farm Orchard Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/farm_orchard.png"
          alt="Mango orchard background"
          className="w-full h-full object-cover opacity-10 filter blur-[1px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream-50 via-cream-50/85 to-cream-50" />
      </div>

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
            Our Process
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-bronze-900 leading-[1.15]"
          >
            The Journey From <br />
            <span className="text-gradient-mango font-black">Farm To Bottle</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-base sm:text-lg text-bronze-600 max-w-xl mx-auto leading-relaxed font-light"
          >
            Sip with complete trust. We maintain absolute transparency in how every bottle of Aamrit is harvested, pressed, and sealed.
          </motion.p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-cream-300/60 md:border-l-0 md:flex md:flex-col items-center">
          
          {/* Static Background timeline center line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-cream-200/80" />
          
          {/* Dynamic Scroll-filled line */}
          <motion.div
            style={{ scaleY }}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-mango-500 to-forest-500 origin-top z-10"
          />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isEven = idx % 2 === 0;

            return (
              <div
                key={step.number}
                className="relative mb-20 md:mb-28 last:mb-0 pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-20 w-full"
              >
                {/* Timeline circle badge - Animates scale and color as it enters viewport */}
                <motion.div
                  initial={{ scale: 0.75, backgroundColor: '#FAF6EE', borderColor: '#E5D5C5' }}
                  whileInView={{ scale: 1.1, backgroundColor: '#FFFFFF', borderColor: '#FF9500' }}
                  viewport={{ once: false, margin: '-120px' }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className="absolute left-[-9px] md:left-1/2 md:-translate-x-1/2 top-0.5 w-7 h-7 rounded-full border-2 shadow-sm flex items-center justify-center z-20 cursor-default"
                >
                  <span className="font-display text-[10px] font-black text-mango-600">{step.number}</span>
                </motion.div>

                {/* Card placement */}
                <div className={`flex flex-col ${isEven ? 'md:items-end md:text-right' : 'md:order-2 md:items-start md:text-left'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50, y: 15 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.7, type: 'spring', stiffness: 50, damping: 12 }}
                    className="group p-8 sm:p-10 rounded-3xl glass-panel shadow-sm border border-cream-200 bg-white/70 hover:bg-white hover:shadow-md transition-all duration-300 max-w-lg w-full cursor-default"
                  >
                    <div className={`flex items-center space-x-4 mb-4 ${isEven ? 'md:flex-row-reverse md:space-x-reverse' : 'flex-row'}`}>
                      <div className="p-3.5 bg-gradient-to-br from-mango-100/80 to-mango-200/30 text-mango-600 rounded-xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                        <Icon size={22} />
                      </div>
                      <div>
                        <span className="font-display text-xs font-bold uppercase tracking-wider text-forest-600 block">
                          {step.subtitle}
                        </span>
                        <h3 className="font-serif text-2xl font-bold text-bronze-900 mt-0.5 group-hover:text-mango-600 transition-colors">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="font-display text-sm sm:text-base text-bronze-700 leading-relaxed font-light">
                      {step.description}
                    </p>
                  </motion.div>
                </div>

                {/* Right empty column */}
                <div className="hidden md:block" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
