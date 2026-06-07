/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Hammer, Menu, X, Phone, HardHat, Award } from 'lucide-react';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { title: "About Us", href: "#about-us-section" },
    { title: "Services", href: "#services-section" },
    { title: "Transformations", href: "#before-after-showcase" },
    { title: "Projects", href: "#featured-projects-section" },
    { title: "Why Us", href: "#why-choose-us-section" },
    { title: "Process", href: "#work-process-section" },
    { title: "FAQ", href: "#faq-section" }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Mini top credentials ribbon */}
      <div id="top-credential-ribbon" className="bg-slate-950 text-slate-400 text-[10px] sm:text-xs py-1.5 px-4 border-b border-slate-900/50 flex justify-between items-center z-50 relative">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <HardHat className="w-3.5 h-3.5 text-orange-500" />
            <span className="font-mono text-slate-300 font-bold hidden sm:inline">STATE GC LIC:</span> <span className="font-mono text-slate-200">#GC-98240-5A</span>
          </span>
          <span className="hidden md:inline-flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-slate-300">Class A $5M General Liability Insured & Bonded</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a href="tel:1-800-555-0199" className="hover:text-orange-400 transition font-mono flex items-center gap-1 text-slate-300">
            <Phone className="w-3 h-3 text-orange-500" />
            <span>1-800-555-0199</span>
          </a>
        </div>
      </div>

      <header
        id="main-sticky-header"
        className={`sticky top-0 z-40 w-full transition-all duration-350 border-b ${
          isScrolled 
            ? 'bg-slate-950/90 backdrop-blur-md border-slate-900/80 shadow-lg py-3' 
            : 'bg-slate-950 border-slate-900/50 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo with Industrial Badge */}
          <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-3.5 group"
          >
            <div id="logo-icon-box" className="w-10 h-10 bg-[#F97316] flex items-center justify-center rounded-sm font-black text-2xl italic text-white shadow-lg transition-transform duration-300 group-hover:scale-105">
              A
            </div>
            <div className="text-left">
              <span id="logo-main-text" className="text-xl font-black text-white tracking-tighter uppercase leading-none block font-display">
                Apex <span className="text-[#F97316]">Builders</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase block leading-none mt-1 font-mono">
                Licensed Contractor
              </span>
            </div>
          </a>

          {/* Desktop Anchor Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="px-3.5 py-2 text-xs font-bold text-slate-300 tracking-wider uppercase hover:text-[#F97316] transition-all duration-200"
              >
                {link.title}
              </a>
            ))}
          </nav>

          {/* Action Estimate buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:1-800-555-0199"
              className="px-5 py-2.5 bg-transparent border border-white/20 text-white font-bold rounded-sm hover:bg-white/5 transition-all text-xs uppercase tracking-wider"
            >
              Call Now
            </a>
            <a 
              href="#lead-generation-section"
              onClick={(e) => handleLinkClick(e, '#lead-generation-section')}
              id="nav-cta-btn"
              className="px-6 py-2.5 bg-[#F97316] text-white font-bold text-xs tracking-wider uppercase rounded-sm hover:bg-[#ea580c] transition-all duration-200 shadow-lg shadow-orange-900/20"
            >
              Get Free Estimate
            </a>
          </div>

          {/* Mobile menu slider button */}
          <div className="flex items-center lg:hidden">
            <button
              id="mobile-nav-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white bg-slate-900 border border-slate-850 hover:border-slate-800 rounded-lg transition"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile menu expanded container */}
        {isMobileMenuOpen && (
          <div id="mobile-dropdown-menu" className="lg:hidden absolute top-full left-0 right-0 bg-slate-950 border-b border-slate-900 shadow-2xl p-4 animate-scale-up z-50 text-left">
            <div className="space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.title}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-4 py-3 text-sm font-bold text-slate-300 hover:text-white hover:bg-slate-900 rounded-lg transition"
                >
                  {link.title}
                </a>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-900 flex flex-col gap-2.5">
              <a 
                href="#lead-generation-section"
                onClick={(e) => handleLinkClick(e, '#lead-generation-section')}
                className="w-full text-center py-3.5 bg-[#F97316] hover:bg-[#ea580c] text-white font-bold text-xs tracking-wider uppercase rounded-sm transition-all"
              >
                Get Free Estimate
              </a>
              <a 
                href="tel:1-800-555-0199"
                className="w-full text-center py-2.5 bg-slate-900 hover:bg-slate-850 text-slate-300 font-bold text-xs rounded-sm border border-white/5 flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#F97316]" />
                <span>Call Dispatch: 1-800-555-0199</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
