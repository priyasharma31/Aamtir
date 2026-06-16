import { motion } from 'framer-motion';
import { Leaf, Award, Heart, Sparkles, Droplets } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Organic Alphonso',
    description: 'Sourced exclusively from certified organic coastal orchards in Ratnagiri, hand-harvested at peak brix sweetness.',
    colorBg: 'bg-forest-50/80',
    colorText: 'text-forest-600',
    colorBorder: 'group-hover:border-forest-500/30',
    iconBg: 'bg-forest-100/80',
    glowColor: 'group-hover:shadow-[0_20px_40px_rgba(61,125,79,0.12)]',
  },
  {
    icon: Droplets,
    title: 'Zero Added Sugars',
    description: 'We believe nature is sweet enough. No high fructose syrup, zero artificial additives—just pure fruit nectar.',
    colorBg: 'bg-mango-50/80',
    colorText: 'text-mango-600',
    colorBorder: 'group-hover:border-mango-500/30',
    iconBg: 'bg-mango-100/80',
    glowColor: 'group-hover:shadow-[0_20px_40px_rgba(255,149,0,0.12)]',
  },
  {
    icon: Award,
    title: 'Flash-Pasteurized Quality',
    description: 'Gently preserved to lock in authentic tropical aroma, dietary fibers, and natural bright golden-yellow color.',
    colorBg: 'bg-orange-50/80',
    colorText: 'text-orange-600',
    colorBorder: 'group-hover:border-orange-500/30',
    iconBg: 'bg-orange-100/80',
    glowColor: 'group-hover:shadow-[0_20px_40px_rgba(236,122,8,0.12)]',
  },
  {
    icon: Heart,
    title: 'Loaded with Vitamins',
    description: 'Naturally rich in Vitamin A, Vitamin C, and essential carotenoids that support vision and boost immunity.',
    colorBg: 'bg-red-50/80',
    colorText: 'text-red-600',
    colorBorder: 'group-hover:border-red-500/30',
    iconBg: 'bg-red-100/80',
    glowColor: 'group-hover:shadow-[0_20px_40px_rgba(239,68,68,0.12)]',
  },
  {
    icon: Sparkles,
    title: 'Preservative Free',
    description: 'No added colors, flavors, or chemicals. Aamrit is completely clean, fresh, and close to nature.',
    colorBg: 'bg-cream-100/80',
    colorText: 'text-bronze-800',
    colorBorder: 'group-hover:border-cream-400/40',
    iconBg: 'bg-cream-200/80',
    glowColor: 'group-hover:shadow-[0_20px_40px_rgba(44,27,15,0.08)]',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-aamrit" className="py-32 bg-cream-100/35 relative overflow-hidden">
      {/* Background visual glows */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-forest-100/20 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-mango-200/15 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="w-[92%] max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="font-display text-xs font-bold uppercase tracking-widest text-forest-600 bg-forest-100/60 py-1 px-4 rounded-full inline-block"
          >
            Why Choose Aamrit
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-bronze-900 leading-[1.15]"
          >
            Pure, Authentic, and <br />
            <span className="text-gradient-mango font-black">Uncompromisingly Natural</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-base sm:text-lg text-bronze-600 max-w-xl mx-auto leading-relaxed font-light"
          >
            We raise the gold standard for fruit juices. Discover how Aamrit sets itself apart from the mass-produced industry.
          </motion.p>
        </div>

        {/* Grid Container with Asymmetrical / staggered columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className={`group p-8 rounded-3xl border border-cream-200/60 bg-white/70 hover:bg-white/95 glass-panel transition-all duration-300 flex flex-col justify-between h-full shadow-sm cursor-pointer ${feature.glowColor} ${feature.colorBorder}`}
              >
                <div className="space-y-6">
                  {/* Icon with interactive scaling and spin */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${feature.iconBg} ${feature.colorText} shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    <IconComponent size={28} />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl font-bold text-bronze-900 group-hover:text-mango-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="font-display text-sm sm:text-base text-bronze-600 leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Micro border-accent indicators */}
                <div className="pt-6 mt-6 border-t border-cream-100/50 flex justify-between items-center text-xs font-display font-semibold uppercase tracking-wider text-bronze-400 group-hover:text-mango-600 transition-colors">
                  <span>Certified Clean</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
