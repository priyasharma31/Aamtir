import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bronze-900 text-cream-100 py-16 relative overflow-hidden">
      {/* Background visual glows */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-mango-500/10 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-forest-500/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="w-[92%] max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 border-b border-bronze-800 pb-12">
        
        {/* Left Side: Brand Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center space-x-2">
            <span className="font-serif text-3xl font-bold tracking-wider text-white">
              AAMRIT
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-mango-500" />
          </div>
          <p className="font-display text-sm text-cream-200/80 leading-relaxed max-w-sm">
            Bottling the pure essence of nature. Sourced ethically from Ratnagiri orchards to deliver a luxury Alphonso mango nectar experience.
          </p>
          {/* Socials */}
          <div className="flex space-x-4">
            <a href="#" className="p-2.5 rounded-full bg-bronze-800 hover:bg-mango-500 hover:text-white text-cream-200 transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-bronze-800 hover:bg-mango-500 hover:text-white text-cream-200 transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2.5 rounded-full bg-bronze-800 hover:bg-mango-500 hover:text-white text-cream-200 transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Middle: Quick Links */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-display text-xs font-bold uppercase tracking-wider text-mango-400">Shop</h4>
          <ul className="space-y-2.5 font-display text-sm">
            <li><a href="#flavors" className="text-cream-200/80 hover:text-white transition-colors">Classic Alphonso</a></li>
            <li><a href="#flavors" className="text-cream-200/80 hover:text-white transition-colors">Mango Mint Fusion</a></li>
            <li><a href="#flavors" className="text-cream-200/80 hover:text-white transition-colors">Spiced Mango Blend</a></li>
            <li><a href="#" className="text-cream-200/80 hover:text-white transition-colors">Artisanal Packs</a></li>
          </ul>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <h4 className="font-display text-xs font-bold uppercase tracking-wider text-mango-400">About Us</h4>
          <ul className="space-y-2.5 font-display text-sm">
            <li><a href="#why-aamrit" className="text-cream-200/80 hover:text-white transition-colors">Why Aamrit</a></li>
            <li><a href="#journey" className="text-cream-200/80 hover:text-white transition-colors">Farm to Bottle</a></li>
            <li><a href="#" className="text-cream-200/80 hover:text-white transition-colors">Sustainability</a></li>
            <li><a href="#faq" className="text-cream-200/80 hover:text-white transition-colors">FAQs</a></li>
          </ul>
        </div>

        {/* Right: Newsletter Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-wider text-mango-400">Join the Nectar Club</h4>
            <p className="font-display text-xs text-cream-200/70">
              Subscribe to get exclusive flavor announcements, recipes, and seasonal updates.
            </p>
          </div>
          
          <form className="flex items-stretch bg-bronze-800 rounded-xl overflow-hidden border border-bronze-700 focus-within:border-mango-500 transition-all p-1">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent text-white placeholder-cream-200/50 font-display text-sm px-4 focus:outline-none flex-grow"
              required
            />
            <button
              type="submit"
              className="p-3 bg-mango-500 hover:bg-mango-600 text-white rounded-lg transition-all"
              aria-label="Subscribe"
            >
              <ArrowUpRight size={18} />
            </button>
          </form>
        </div>

      </div>

      {/* Copyright Footer details */}
      <div className="w-[92%] max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream-200/50 font-display space-y-4 md:space-y-0">
        <div>
          &copy; {new Date().getFullYear()} Aamrit Beverages Ltd. All rights reserved.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
        </div>
      </div>
    </footer>
  );
}
