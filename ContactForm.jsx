import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, Mail, Phone, MapPin, Loader2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate server request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <section id="contact" className="py-32 bg-cream-100 bg-grid-pattern relative overflow-hidden">
      {/* Background ambient radial glows */}
      <div className="absolute top-[20%] right-[-10%] w-[550px] h-[550px] bg-mango-200/20 rounded-full filter blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[550px] h-[550px] bg-forest-100/15 rounded-full filter blur-[130px] pointer-events-none" />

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
            Get In Touch
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-bronze-900 leading-[1.15]"
          >
            Connect With Our <br />
            <span className="text-gradient-mango font-black">Mango Enthusiasts</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-base sm:text-lg text-bronze-600 max-w-xl mx-auto leading-relaxed font-light"
          >
            Questions about our process, wholesale inquiries, or partnership deals? We are ready to help.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Left Column: Brand Info Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-6 text-center lg:text-left">
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-bronze-900 leading-tight">
                Aamrit Headquarters
              </h3>
              <p className="font-display text-sm sm:text-base text-bronze-700 leading-relaxed font-light">
                We are fully dedicated to serving you the purest, natural cold-pressed juices in the market. Connect with our dedicated farm managers or support staff.
              </p>
            </div>

            {/* Micro details contact cards */}
            <div className="space-y-4">
              <div className="flex items-center space-x-5 p-6 rounded-3xl bg-white/70 border border-cream-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3.5 bg-mango-100 text-mango-600 rounded-xl flex-shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="font-display text-xs font-bold text-bronze-500 uppercase tracking-widest">Email Us</h4>
                  <p className="font-display text-sm sm:text-base font-bold text-bronze-900 mt-0.5">hello@aamritjuice.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-5 p-6 rounded-3xl bg-white/70 border border-cream-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3.5 bg-forest-100 text-forest-600 rounded-xl flex-shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-display text-xs font-bold text-bronze-500 uppercase tracking-widest">Call Us</h4>
                  <p className="font-display text-sm sm:text-base font-bold text-bronze-900 mt-0.5">+1 (800) 555-MANGO</p>
                </div>
              </div>

              <div className="flex items-center space-x-5 p-6 rounded-3xl bg-white/70 border border-cream-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="p-3.5 bg-orange-100 text-orange-600 rounded-xl flex-shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-display text-xs font-bold text-bronze-500 uppercase tracking-widest">Location</h4>
                  <p className="font-display text-sm sm:text-base font-bold text-bronze-900 mt-0.5">Ratnagiri Orchards, Maharashtra, IN</p>
                </div>
              </div>
            </div>

            {/* Editorial Footer Note */}
            <div className="text-xs text-bronze-500 font-display italic text-center lg:text-left">
              * Response times are typically within 24 hours.
            </div>
          </div>

          {/* Right Column: Interactive Form Panel */}
          <div className="lg:col-span-7">
            <div className="glass-panel bg-white/75 p-8 sm:p-12 md:p-16 rounded-[2.5rem] border border-cream-200/80 shadow-md relative min-h-[520px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full space-y-6"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="font-display text-sm font-bold text-bronze-800">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className={`w-full bg-cream-50/50 border rounded-2xl py-3.5 px-5 text-bronze-900 font-display text-sm focus:outline-none focus:ring-4 focus:ring-mango-400/10 transition-all ${
                            errors.name ? 'border-red-400 focus:border-red-400' : 'border-cream-300 focus:border-mango-500'
                          }`}
                          placeholder="Jane Doe"
                        />
                        {errors.name && <p className="text-xs text-red-500 font-semibold">{errors.name}</p>}
                      </div>

                      {/* Email */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="font-display text-sm font-bold text-bronze-800">
                          Your Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full bg-cream-50/50 border rounded-2xl py-3.5 px-5 text-bronze-900 font-display text-sm focus:outline-none focus:ring-4 focus:ring-mango-400/10 transition-all ${
                            errors.email ? 'border-red-400 focus:border-red-400' : 'border-cream-300 focus:border-mango-500'
                          }`}
                          placeholder="jane@example.com"
                        />
                        {errors.email && <p className="text-xs text-red-500 font-semibold">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label htmlFor="subject" className="font-display text-sm font-bold text-bronze-800">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-cream-50/50 border border-cream-300 rounded-2xl py-3.5 px-5 text-bronze-900 font-display text-sm focus:outline-none focus:ring-4 focus:ring-mango-500/10 focus:border-mango-500 transition-all"
                        placeholder="Wholesale inquiries, partnerships, etc."
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="font-display text-sm font-bold text-bronze-800">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        className={`w-full bg-cream-50/50 border rounded-2xl py-3.5 px-5 text-bronze-900 font-display text-sm focus:outline-none focus:ring-4 focus:ring-mango-400/10 transition-all ${
                          errors.message ? 'border-red-400 focus:border-red-400' : 'border-cream-300 focus:border-mango-500'
                        }`}
                        placeholder="How can we help you..."
                      />
                      {errors.message && <p className="text-xs text-red-500 font-semibold">{errors.message}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-mango-500 to-mango-600 hover:from-mango-600 hover:to-mango-700 text-white font-display font-semibold py-4 px-6 rounded-2xl shadow-md hover:shadow-lg transition-all disabled:opacity-75 disabled:cursor-not-allowed transform hover:-translate-y-0.5 active:translate-y-0"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Sending Nectar Vibes...</span>
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 100 }}
                    className="text-center space-y-6 py-12"
                  >
                    <div className="flex items-center justify-center text-forest-500 drop-shadow-sm">
                      <CheckCircle2 size={80} className="fill-forest-100" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-serif text-3xl font-bold text-bronze-900 leading-tight">
                        Message Sent Successfully!
                      </h3>
                      <p className="font-display text-base text-bronze-600 max-w-md mx-auto font-light">
                        Thank you for reaching out to Aamrit. We have captured your message and our team will get back to you shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="inline-flex items-center space-x-2 bg-cream-200/80 hover:bg-cream-300 text-bronze-900 font-display font-semibold py-3.5 px-8 rounded-full shadow-sm hover:shadow-md transition-all"
                    >
                      <span>Send Another Message</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
