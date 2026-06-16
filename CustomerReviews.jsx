import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Aishwarya Sen',
    location: 'Mumbai, India',
    rating: 5,
    quote: 'Pure Alphonso bliss! Aamrit tastes like you just bit into a fresh, chilled Ratnagiri mango. There is none of that artificial syrupy aftertaste you get with standard store-bought juice brands. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    tag: 'Verified Connoisseur',
  },
  {
    id: 2,
    name: 'Marcus Sterling',
    location: 'London, UK',
    rating: 5,
    quote: 'I was skeptical about "no added sugar" juices, but Aamrit is naturally thick and incredibly sweet. The packaging feels super premium, and the taste is unparalleled. The Mango Mint flavor is my personal favorite.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    tag: 'Chef & Mixologist',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    location: 'Delhi, India',
    rating: 5,
    quote: 'It is so hard to find pure mango juice that doesn’t have preservatives. Aamrit has become a daily treat for my kids. Knowing that it has no chemicals and is flash-pasteurized gives me complete peace of mind.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150',
    tag: 'Organic Enthusiast',
  },
];

export default function CustomerReviews() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Auto-advance reviews
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir) => ({
      x: dir < 0 ? 120 : -120,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section id="reviews" className="py-32 bg-cream-100/35 relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-1/2 left-[-10%] -translate-y-1/2 w-[450px] h-[450px] bg-forest-100/20 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-[-10%] -translate-y-1/2 w-[450px] h-[450px] bg-mango-200/20 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="w-[92%] max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-xs font-bold uppercase tracking-widest text-forest-600 bg-forest-100/60 py-1 px-4 rounded-full inline-block"
          >
            Testimonials
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-bronze-900 leading-[1.15]"
          >
            Loved By Mango <br />
            <span className="text-gradient-mango font-black">Connoisseurs Worldwide</span>
          </motion.h2>
        </div>

        {/* Testimonial slider */}
        <div className="max-w-4xl mx-auto relative px-4 sm:px-16">
          
          {/* Editorial quotation icon background */}
          <div className="absolute top-[-40px] left-6 sm:left-20 text-mango-200 opacity-30 z-0">
            <Quote size={110} className="fill-mango-200" />
          </div>

          <div className="relative z-10 glass-panel bg-white/70 p-8 sm:p-16 rounded-[2.5rem] border border-cream-200 shadow-md min-h-[350px] flex flex-col justify-between overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={reviews[index].id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8 flex flex-col justify-between h-full"
              >
                {/* Stars and Tag panel */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1.5">
                    {[...Array(reviews[index].rating)].map((_, i) => (
                      <Star key={i} size={20} className="text-mango-500 fill-mango-500" />
                    ))}
                  </div>
                  <span className="font-display text-[10px] font-bold uppercase tracking-widest text-forest-600 bg-forest-50 border border-forest-100 py-1 px-3 rounded-full">
                    {reviews[index].tag}
                  </span>
                </div>

                {/* Testimonial Quote */}
                <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl text-bronze-900 leading-relaxed italic font-medium">
                  "{reviews[index].quote}"
                </blockquote>

                {/* Reviewer Avatars */}
                <div className="flex items-center space-x-4 pt-4 border-t border-cream-100/50">
                  <img
                    src={reviews[index].image}
                    alt={reviews[index].name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-mango-400 shadow-sm"
                  />
                  <div>
                    <h4 className="font-display text-base sm:text-lg font-bold text-bronze-900">
                      {reviews[index].name}
                    </h4>
                    <p className="font-display text-xs sm:text-sm text-forest-600 font-semibold">
                      {reviews[index].location}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-center sm:justify-between items-center mt-10 sm:absolute sm:top-1/2 sm:-translate-y-1/2 sm:left-0 sm:right-0 sm:mt-0 sm:px-2 z-20 gap-4">
            <button
              onClick={handlePrev}
              className="p-4 rounded-full bg-white border border-cream-200 shadow-md hover:shadow-lg hover:bg-cream-50 text-bronze-900 transition-all transform hover:-translate-x-0.5 active:translate-x-0"
              aria-label="Previous review"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={handleNext}
              className="p-4 rounded-full bg-white border border-cream-200 shadow-md hover:shadow-lg hover:bg-cream-50 text-bronze-900 transition-all transform hover:translate-x-0.5 active:translate-x-0"
              aria-label="Next review"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-8 bg-mango-500' : 'w-2.5 bg-cream-300'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
