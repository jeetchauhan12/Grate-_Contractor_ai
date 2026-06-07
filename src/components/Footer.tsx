/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SERVICES } from '../data';
import { 
  Hammer, Phone, Mail, MapPin, Clock, Facebook, Instagram, Linkedin, 
  Youtube, Info, CheckSquare, HardHat, FileText 
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="premium-dark-footer" className="bg-[#0B1222] border-t border-white/10 text-slate-400 relative z-10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section grids */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 text-left">
          
          {/* Column 1: Company Profile Info */}
          <div className="space-y-4">
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 bg-[#F97316] flex items-center justify-center rounded-sm font-black text-2xl italic text-white shadow-lg">
                A
              </div>
              <span className="text-xl font-black text-white tracking-tighter uppercase font-display">
                Apex <span className="text-[#F97316]">Builders</span>
              </span>
            </a>
            
            <p className="text-slate-400 text-xs leading-relaxed">
              ApexBuilders is a multi-licensed, fully bonded and insured general contractor. Decades of combined engineering and layout experience delivering commercial builds and structural integrity home renovations.
            </p>

            <div className="pt-2">
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500 block">Headquarters Coordinates</span>
              <span className="text-slate-300 font-mono text-xs mt-0.5 block flex items-center gap-1.5">
                <HardHat className="w-4 h-4 text-orange-500" />
                <span>State GC License #GC-98240-5A</span>
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-1.5 font-sans">
              <Info className="w-4 h-4 text-orange-500" />
              <span>Company Links</span>
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#about-us-section" onClick={(e) => handleLinkClick(e, '#about-us-section')} className="hover:text-orange-500 hover:translate-x-1 inline-block transition duration-200">
                  About Us Story & Mission
                </a>
              </li>
              <li>
                <a href="#before-after-showcase" onClick={(e) => handleLinkClick(e, '#before-after-showcase')} className="hover:text-orange-500 hover:translate-x-1 inline-block transition duration-200">
                  Before & After Comparative Slider
                </a>
              </li>
              <li>
                <a href="#featured-projects-section" onClick={(e) => handleLinkClick(e, '#featured-projects-section')} className="hover:text-orange-500 hover:translate-x-1 inline-block transition duration-200">
                  Featured Residential & Commercial Projects
                </a>
              </li>
              <li>
                <a href="#why-choose-us-section" onClick={(e) => handleLinkClick(e, '#why-choose-us-section')} className="hover:text-orange-500 hover:translate-x-1 inline-block transition duration-200">
                  Why Contractors Choose Us
                </a>
              </li>
              <li>
                <a href="#work-process-section" onClick={(e) => handleLinkClick(e, '#work-process-section')} className="hover:text-orange-500 hover:translate-x-1 inline-block transition duration-200">
                  Our Structured Step Timeline
                </a>
              </li>
              <li>
                <a href="#faq-section" onClick={(e) => handleLinkClick(e, '#faq-section')} className="hover:text-orange-500 hover:translate-x-1 inline-block transition duration-200">
                  Frequently Answered FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Services shortcuts */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5 flex items-center gap-1.5 font-sans">
              <CheckSquare className="w-4 h-4 text-orange-500" />
              <span>Our Services</span>
            </h4>
            <ul className="grid grid-cols-1 gap-2 text-xs">
              {SERVICES.map(s => (
                <li key={s.id}>
                  <a 
                    href="#services-section" 
                    onClick={(e) => handleLinkClick(e, '#services-section')}
                    className="hover:text-orange-500 hover:translate-x-1 inline-block transition duration-200 truncate max-w-full"
                  >
                    🔨 {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Working Hours */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-1 flex items-center gap-1.5 font-sans">
              <Mail className="w-4 h-4 text-orange-500" />
              <span>Contact Dispatch</span>
            </h4>
            
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-300 font-semibold">Toll Free Phone</span>
                  <a href="tel:1-800-555-0199" className="hover:text-white transition">1-800-555-0199</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-300 font-semibold">HQ Headquarters</span>
                  <span className="block text-slate-400">8420 Wilshire Blvd, Beverly Hills, CA 90211</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-slate-300 font-semibold">Working Hours</span>
                  <span className="block text-slate-400">Mon - Sat: 07:00 AM - 07:00 PM</span>
                  <span className="block text-red-400 text-[10px] uppercase font-bold mt-0.5">Closed Sunday</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer bottom rail / trust bar */}
        <div className="border-t border-white/5 pt-8 mt-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap justify-center lg:justify-start gap-6">
            <div className="flex items-center gap-2 opacity-70">
              <div className="w-2 h-2 rounded-full bg-[#22C55E]"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest font-mono">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 opacity-70">
              <div className="w-2 h-2 rounded-full bg-[#22C55E]"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest font-mono">Certified Pros</span>
            </div>
            <div className="flex items-center gap-2 opacity-70">
              <div className="w-2 h-2 rounded-full bg-[#22C55E]"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest font-mono">Warranty Guaranteed</span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-6 text-slate-500 text-[10px] font-bold uppercase tracking-widest font-mono">
             <span>&copy; {currentYear} Apex Builders Group</span>
             <div className="hidden sm:block w-px h-4 bg-white/10"></div>
             <div className="flex gap-4">
               <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a>
               <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
               <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Facebook</a>
             </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
