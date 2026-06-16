import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Where do you source your mangoes?',
    answer: 'All our Alphonso mangoes are sourced directly from certified organic farms in the coastal region of Ratnagiri, Maharashtra (India). This unique coastal soil and tropical climate produce the highest quality, most aromatic, and sweet Alphonso mangoes in the world.',
  },
  {
    question: 'Is there really zero added sugar or artificial sweeteners?',
    answer: 'Absolutely. Aamrit has zero added cane sugar, zero high fructose corn syrup, and zero chemical sweeteners (like stevia, aspartame, or sucralose). The sweetness is 100% natural, derived solely from sun-ripened, organic Alphonso mangoes.',
  },
  {
    question: 'How do you keep the juice fresh without chemical preservatives?',
    answer: 'We use a process called flash-pasteurization. The juice is quickly heated to a precise temperature to eliminate pathogens, and then instantly cooled down. This preserves the natural enzymes, taste, color, and nutritional value without any artificial chemicals.',
  },
  {
    question: 'What is the shelf life of Aamrit Mango Juice?',
    answer: 'Unopened, our amber glass bottles have a shelf life of up to 6 months due to the vacuum seal from flash pasteurization. Once opened, please keep refrigerated and consume within 3-4 days to enjoy optimal freshness.',
  },
  {
    question: 'Why do you use amber glass bottles instead of plastic?',
    answer: 'Amber glass block UV and visible light wavelengths that cause juice oxidation and degradation of vitamins. Glass is also 100% recyclable, chemical-free, and ensures that the organic flavor profile of the mango nectar is never altered.',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes, we ship to selected countries with temperature-controlled shipping methods to make sure the organic product reaches your doorstep in pristine condition. Enter your location at checkout to see eligibility.',
  },
];

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <motion.div
      layout
      className={`rounded-2xl border transition-all duration-300 ${
        isOpen
          ? 'bg-white border-mango-400 shadow-md ring-4 ring-mango-400/5'
          : 'bg-white/60 border-cream-200 hover:bg-white hover:border-cream-300 hover:shadow-sm'
      } overflow-hidden p-6 sm:p-8 cursor-pointer`}
      onClick={onToggle}
    >
      <div className="flex items-start justify-between space-x-4">
        <div className="flex items-start space-x-4">
          <div className={`p-2 rounded-xl mt-0.5 ${
            isOpen ? 'bg-mango-100 text-mango-600' : 'bg-cream-100 text-bronze-500'
          }`}>
            <HelpCircle size={18} />
          </div>
          <span className="font-serif text-lg sm:text-xl font-bold text-bronze-900 leading-tight">
            {faq.question}
          </span>
        </div>
        
        <div className={`p-2 rounded-full flex-shrink-0 transition-all duration-300 ${
          isOpen ? 'bg-mango-500 text-white rotate-180' : 'bg-cream-200/50 text-bronze-700'
        }`}>
          {isOpen ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </div>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="font-display text-sm sm:text-base text-bronze-700 leading-relaxed pl-11">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-32 bg-cream-50 relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-[20%] left-[-10%] w-[450px] h-[450px] bg-forest-100/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-mango-100/15 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="w-[92%] max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-xs font-bold uppercase tracking-widest text-forest-600 bg-forest-100/60 py-1 px-4 rounded-full inline-block"
          >
            Got Questions?
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-bronze-900 leading-[1.15]"
          >
            Frequently Asked <br />
            <span className="text-gradient-mango font-black">Questions</span>
          </motion.h2>
        </div>

        {/* FAQ List Cards */}
        <motion.div
          layout
          className="space-y-4"
        >
          {faqs.map((faq, idx) => (
            <FAQItem
              key={idx}
              faq={faq}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
            />
          ))}
        </motion.div>

      </div>
    </section>
  );
}
