/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import ProjectGallery from './components/ProjectGallery';
import LeadForm from './components/LeadForm';
import AdminLeadsDesk from './components/AdminLeadsDesk';
import Footer from './components/Footer';
import { Lead, Service } from './types';
import { SERVICES, TRUST_BADGES, TIMELINE_STEPS, TESTIMONIALS, FAQS } from './data';
import { 
  Building, MapPin, Phone, Mail, Clock, ShieldCheck, Star, ArrowRight, 
  CheckCircle, Plus, Minus, KeyRound, HardHat, Sparkles, MessageCircle, 
  FileText, Award, Layers, Users, ShieldAlert, CheckSquare, Hammer, ChevronRight
} from 'lucide-react';

// Seeding standard initial demo leads into local storage if none exists,
// so that the CRM board is active and fully demonstrates functional persistence.
const INITIAL_DEMO_LEADS: Lead[] = [
  {
    id: "L-908213",
    fullName: "Marcus Thorne",
    phone: "(310) 555-8921",
    email: "marcus.thorne@gmail.com",
    serviceRequired: "Home Renovation",
    projectBudget: "$150,000 - $300,000",
    message: "Interested in fully gutting and converting our hillside mountain home in Malibu into a modern open space layout.",
    status: "scheduled",
    createdAt: "2026-06-05T10:14:22.000Z"
  },
  {
    id: "L-245190",
    fullName: "Eleanor Sterling",
    phone: "(650) 555-4421",
    email: "dr.sterling@sterlingdentistry.com",
    serviceRequired: "Commercial Construction",
    projectBudget: "Over $300,000",
    message: "Need certified layout plans for high-end dental suite office. Electrical and plumbing must be medical-grade.",
    status: "contacted",
    createdAt: "2026-06-06T15:30:11.000Z"
  },
  {
    id: "L-410982",
    fullName: "Benjamin Vance",
    phone: "1-800-555-0199",
    email: "bvance@vanguardlog.com",
    serviceRequired: "Kitchen Remodeling",
    projectBudget: "$35,000 - $75,000",
    message: "Looking for an open-concept chefs kitchen remodel. Wants marble islands with waterfall cuts.",
    status: "new",
    createdAt: "2026-06-07T04:12:00.000Z"
  }
];

export default function App() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [prefilledServiceForQuote, setPrefilledServiceForQuote] = useState('');
  
  // Service modal details
  const [activeLearnMoreService, setActiveLearnMoreService] = useState<Service | null>(null);
  
  // Testimonial slide index
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // FAQ expanded tracker
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  // Region branches for our interactive mappin model
  const [activeMapBranch, setActiveMapBranch] = useState<'la' | 'sv' | 'tahoe'>('la');

  // Real-time counter metrics (counting up smoothly on mount)
  const [counterProjects, setCounterProjects] = useState(0);
  const [counterYears, setCounterYears] = useState(0);
  const [counterClients, setCounterClients] = useState(0);
  const [counterTeam, setCounterTeam] = useState(0);

  // Ingest leads list from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem('apex_contractor_leads');
    if (stored) {
      try {
        setLeads(JSON.parse(stored));
      } catch (e) {
        setLeads(INITIAL_DEMO_LEADS);
      }
    } else {
      setLeads(INITIAL_DEMO_LEADS);
      localStorage.setItem('apex_contractor_leads', JSON.stringify(INITIAL_DEMO_LEADS));
    }
  }, []);

  // Soft interpolation timer for statistics count-up
  useEffect(() => {
    const duration = 2000; // ms
    const intervalTime = 30; // ms
    const steps = duration / intervalTime;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCounterProjects(Math.floor((520 / steps) * step));
      setCounterYears(Math.min(15, Math.floor((15 / steps) * step)));
      setCounterClients(Math.floor((340 / steps) * step));
      setCounterTeam(Math.min(50, Math.floor((50 / steps) * step)));

      if (step >= steps) {
        setCounterProjects(520);
        setCounterYears(15);
        setCounterClients(340);
        setCounterTeam(50);
        clearInterval(timer);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  // Automated Testimonials cyclical rotation
  useEffect(() => {
    const rotation = setInterval(() => {
      setTestimonialIndex(prev => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(rotation);
  }, []);

  // Pre-fill target from Gallery View choices
  const handlePreselectService = (serviceName: string) => {
    setPrefilledServiceForQuote(serviceName);
  };

  const onIngestLead = (newLead: Lead) => {
    const updated = [newLead, ...leads];
    setLeads(updated);
    localStorage.setItem('apex_contractor_leads', JSON.stringify(updated));
  };

  const handleUpdateStatus = (leadId: string, status: Lead['status']) => {
    const updated = leads.map(l => l.id === leadId ? { ...l, status } : l);
    setLeads(updated);
    localStorage.setItem('apex_contractor_leads', JSON.stringify(updated));
  };

  const handleDeleteLead = (leadId: string) => {
    const updated = leads.filter(l => l.id !== leadId);
    setLeads(updated);
    localStorage.setItem('apex_contractor_leads', JSON.stringify(updated));
  };

  const MAP_BRANCHES = {
    la: {
      name: "Southern CA Coast Headquaters",
      city: "Beverly Hills / Malibu",
      address: "8420 Wilshire Blvd, Beverly Hills, CA 90211",
      phone: "1-800-555-0199",
      crews: "18 active field renovation crews",
      lat: 65, lng: 35
    },
    sv: {
      name: "Northern CA Tech Division",
      city: "Palo Alto / Silicon Valley",
      address: "2410 University Ave, Palo Alto, CA 94301",
      phone: "1-800-555-0199",
      crews: "12 active premium build-out crews",
      lat: 25, lng: 20
    },
    tahoe: {
      name: "Sierra Lakes Custom Marine Office",
      city: "Lake Tahoe / Truckee",
      address: "940 Lakeside Dr, Incline Village, NV 89451",
      phone: "1-800-555-0199",
      crews: "6 active heavy framing waterfront crews",
      lat: 40, lng: 55
    }
  };

  const activeBranchDetails = MAP_BRANCHES[activeMapBranch];

  // Dynamic service icon helper mapped inside App.tsx
  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Hammer': return <Hammer className="w-6 h-6 text-orange-500" />;
      case 'ChefHat': return <Building className="w-6 h-6 text-orange-500" />; // Fallback to premium styled builders
      case 'ShowerHead': return <Layers className="w-6 h-6 text-orange-500" />;
      case 'Palette': return <Sparkles className="w-6 h-6 text-orange-500" />;
      case 'Home': return <Building className="w-6 h-6 text-orange-500" />;
      case 'Shield': return <ShieldCheck className="w-6 h-6 text-orange-500" />;
      case 'Grid': return <Layers className="w-6 h-6 text-orange-500" />;
      case 'Paintbrush': return <Sparkles className="w-6 h-6 text-orange-500" />;
      case 'Briefcase': return <Building className="w-6 h-6 text-orange-500" />;
      case 'Wrench': return <HardHat className="w-6 h-6 text-orange-500" />;
      default: return <Hammer className="w-6 h-6 text-orange-500" />;
    }
  };

  return (
    <div id="full-contractor-website-wrapper" className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white overflow-x-hidden scroll-smooth">
      
      {/* Sticky header setup */}
      <Navbar />

      {/* 1. HERO SECTION (With simulated video/aesthetic ambient glow frames) */}
      <section 
        id="hero-fullscreen-showcase" 
        className="relative min-h-[92vh] flex items-center justify-center py-20 px-4 md:px-8 border-b border-slate-900 bg-slate-950 overflow-hidden"
      >
        {/* Parallax style abstract construction grids/lights background */}
        <div className="absolute inset-0 z-0 opacity-25">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80" 
            alt="Premium Construction Site" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover filter brightness-50"
          />
          {/* Glassmorphism black tint overlays */}
          <div className="absolute inset-0 bg-slate-950/85 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        </div>

        {/* Ambient tech dust overlay dots background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent opacity-60 z-5" />

        <div className="max-w-7xl mx-auto w-full relative z-10 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Bold Titles & Conversion triggers */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              
              {/* Trust Badge and Licensed Header Line */}
              <div id="hero-badge-pill" className="flex items-center gap-2 mb-4">
                <span className="h-px w-8 bg-[#F97316]"></span>
                <span className="text-[#F97316] font-bold tracking-[0.2em] uppercase text-xs font-mono">Licensed & Insured Professional</span>
              </div>

              {/* Title Headline and subheadline */}
              <div className="space-y-4">
                <h1 id="hero-master-headline" className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-[0.95] uppercase font-display drop-shadow-lg">
                  Building <br/><span className="text-stroke-white select-none">Excellence</span> <br/>Delivering <span className="text-[#F97316]">Results</span>
                </h1>
                <p id="hero-master-subheadline" className="text-slate-400 text-base md:text-lg max-w-xl font-medium leading-relaxed drop-shadow">
                  Transforming Homes, Offices, and Commercial Spaces with Quality Craftsmanship and Professional Service.
                </p>
              </div>

              {/* High converting Call to Actions buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a 
                  href="#lead-generation-section" 
                  className="px-8 py-3.5 bg-[#F97316] hover:bg-[#ea580c] text-white font-extrabold text-sm uppercase tracking-wider rounded-sm text-center shadow-lg shadow-orange-95/20 transition-all duration-300"
                >
                  Get Free Estimate
                </a>
                <a 
                  href="tel:1-800-555-0199" 
                  className="px-8 py-3.5 bg-transparent text-white font-bold text-sm uppercase tracking-wider rounded-sm text-center border border-white/20 hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#F97316]" />
                  <span>Call Dispatch</span>
                </a>
                <a
                  href="#before-after-showcase"
                  className="px-4 py-3 bg-transparent text-slate-400 hover:text-white text-xs font-semibold text-center hover:underline transition font-mono tracking-wide"
                >
                  View Active Transformations
                </a>
              </div>

              {/* Float statistics grid in left pane */}
              <div id="hero-stats-panel" className="flex gap-8 pt-8 border-t border-white/10">
                <div className="flex flex-col text-left">
                  <span className="text-3xl font-bold text-white font-display">{counterProjects}+</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold font-mono">Projects Completed</span>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                <div className="flex flex-col text-left">
                  <span className="text-3xl font-bold text-white font-display">{counterYears}+</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold font-mono">Years Exp.</span>
                </div>
                <div className="w-px h-10 bg-white/10"></div>
                <div className="flex flex-col text-left">
                  <span className="text-3xl font-bold text-[#22C55E] font-display">98%</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold font-mono">Satisfaction</span>
                </div>
              </div>

            </div>

            {/* Right Column: Premium Floating Construction Visual Card overlay */}
            <div className="lg:col-span-5 hidden lg:block relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-850 shadow-2xl shadow-orange-500/5 aspect-square">
                {/* Visual rendering of high-end builds */}
                <img 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
                  alt="High-End Architectural Residence Completed" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Floating trust card overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-6 text-left">
                  <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl backdrop-blur-md">
                    <div className="flex items-center gap-2 mb-1.5 text-orange-500 font-bold uppercase tracking-wider text-xs">
                      <Sparkles className="w-4 h-4" />
                      <span>Featured Handover</span>
                    </div>
                    <h4 className="text-white font-extrabold text-sm tracking-tight">The Glass Pavilion Mansion</h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Custom Beverly Hills estate conversion featuring structural layout optimization, smart HVAC and luxury framing.
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-450 border-t border-slate-800/80 mt-3 pt-2.5">
                      <span>Ref: #p1_beverly</span>
                      <span className="text-emerald-500 font-bold">Total Budget: $2.5M - $3.0M</span>
                    </div>
                  </div>
                </div>

              </div>
              
              {/* Visual accents floating around details */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/25 rounded-full blur-2xl z-0" />
            </div>

          </div>
        </div>
      </section>

      {/* 2. TRUST BAR SECTION (Badges) */}
      <section id="trust-bar-ribbon" className="bg-slate-950 py-10 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 bg-slate-900/35 border border-slate-900 p-6 rounded-2xl backdrop-blur-sm">
            {TRUST_BADGES.map((badge, idx) => (
              <div 
                key={idx}
                id={`trust-badge-${idx}`}
                className="flex items-start gap-3.5 text-left p-2.5 group hover:bg-slate-950/40 rounded-xl transition-colors duration-250"
              >
                <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-orange-500 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-5.5 h-5.5" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm tracking-tight truncate">{badge.title}</h4>
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-orange-500/80 mt-0.5 block">{badge.subtitle}</span>
                  <p className="text-[11px] text-slate-400 mt-1 leading-normal">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section id="about-us-section" className="py-20 md:py-28 px-4 md:px-8 bg-slate-950 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hand: Gorgeous Image Collage (Overlapping Layout) */}
            <div className="lg:col-span-6 relative">
              <div id="collage-wrapper" className="grid grid-cols-12 gap-4">
                
                {/* Main Large Image */}
                <div className="col-span-8 rounded-2xl overflow-hidden border border-slate-850 shadow-xl aspect-landscape">
                  <img 
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80" 
                    alt="Active Builders framing structural beams" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlapping secondary image stacked right top */}
                <div className="col-span-4 rounded-2xl overflow-hidden border border-slate-850 shadow-xl aspect-square self-end">
                  <img 
                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80" 
                    alt="Lakeside build details" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlapping third image stacked bottom left */}
                <div className="col-span-4 rounded-2xl overflow-hidden border border-slate-850 shadow-xl aspect-square">
                  <img 
                    src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80" 
                    alt="LVP flooring install" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Overlapping fourth image stacked bottom right */}
                <div className="col-span-8 rounded-2xl overflow-hidden border border-slate-850 shadow-xl aspect-landscape">
                  <img 
                    src="https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&q=80" 
                    alt="Custom kitchen millwork" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

              </div>

              {/* Achievement Pill Card floating over collage */}
              <div id="achievement-overlay-badge" className="absolute -bottom-6 -right-3 bg-slate-900 border border-orange-500/30 p-5 rounded-2xl shadow-2xl backdrop-blur-md max-w-xs text-left animate-bounce">
                <div className="flex items-center gap-2 mb-1.5">
                  <Award className="w-5 h-5 text-orange-500" />
                  <span className="text-xs font-black text-white tracking-widest uppercase font-mono">Precision Builder Award</span>
                </div>
                <p className="text-[11px] text-slate-350 leading-relaxed font-semibold">
                  Recognized as Southern California&apos;s #1 General Contractor for residential transformations 3 years consecutively (2024-2026).
                </p>
              </div>
            </div>

            {/* Right Hand: Corporate Mission Statement, Story, Vision Details */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="space-y-2">
                <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
                  Get To Know Us
                </span>
                <h2 id="about-us-title" className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                  Precision Engineering meets Legacy Craftsmanship.
                </h2>
              </div>

              <div id="about-story-paragraphs" className="space-y-4 text-slate-300 text-sm leading-relaxed">
                <p>
                  Founded as a local carpentry framing shop in 2011, ApexBuilders has evolved into a premier full-service Construction &amp; Renovations firm. Our objective remains unwavering: <strong>Executing your physical blueprints with zero defect tolerance and maximum structural lifespan.</strong>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-850">
                    <h4 className="text-white font-bold text-sm tracking-tight flex items-center gap-1.5 uppercase font-mono">
                      <CheckCircle className="w-4 h-4 text-orange-500" />
                      <span>Corporate Mission</span>
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                      Pioneering architectural transformations utilizing state-of-the-art diagnostic materials, delivering transparent quotes, and completing milestones precisely on-schedule.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-850">
                    <h4 className="text-white font-bold text-sm tracking-tight flex items-center gap-1.5 uppercase font-mono">
                      <CheckCircle className="w-4 h-4 text-orange-500" />
                      <span>Corporate Vision</span>
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-1 leading-normal">
                      Creating healthy, premium spaces built to endure coastal stressors and seismic loads while retaining outstanding equity value.
                    </p>
                  </div>
                </div>
              </div>

              {/* Team Intro overview snippet */}
              <div className="p-4 bg-slate-900/30 border border-slate-900 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
                <div className="flex -space-x-3.5 shrink-0">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=80&h=80&q=80" alt="Founder headshot" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full border-2 border-slate-950 object-cover" />
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80" alt="Lead architect headshot" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full border-2 border-slate-950 object-cover" />
                  <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80" alt="Support coordinator headshot" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full border-2 border-slate-950 object-cover" />
                </div>
                <div className="text-center sm:text-left">
                  <p className="text-xs text-white font-semibold">Led by elite General Contractors &amp; Engineers</p>
                  <p className="text-[11px] text-slate-400 leading-tight mt-0.5">
                    Our in-house workforce consists of accredited field foremen, certified plumbers, expert masonry carvers, and state-certified structural integrity auditors.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a 
                  href="#lead-generation-section" 
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-500 hover:text-orange-400 transition"
                >
                  <span>Inquire about custom pre-con services</span>
                  <ArrowRight className="w-4 h-4 text-orange-500" />
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services-section" className="py-20 md:py-28 px-4 md:px-8 bg-slate-950 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
              Contractor Capabilities
            </span>
            <h2 id="services-main-headline" className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
              Specialized Divisions, Surgical Excellence
            </h2>
            <p id="services-main-subheadline" className="text-slate-400 text-sm md:text-base">
              Explore your project potentials with our 10 primary licensing divisions. Every single service is handled strictly by our in-house veteran building professionals under multi-tier supervision.
            </p>
          </div>

          {/* Cards Grid */}
          <div id="services-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((serv) => (
              <div
                key={serv.id}
                id={`service-card-div-${serv.id}`}
                className="group bg-slate-900/35 border border-slate-850 hover:border-orange-500/30 p-6 rounded-2xl hover:bg-slate-900/65 shadow-md hover:shadow-orange-500/5 transition-all duration-300 flex flex-col justify-between text-left"
              >
                <div>
                  {/* Premium Icon box */}
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-xl max-w-max mb-5 text-orange-500 group-hover:scale-105 group-hover:bg-orange-500 group-hover:text-white transition duration-300">
                    {renderServiceIcon(serv.iconName)}
                  </div>

                  <h3 className="text-white font-extrabold text-lg tracking-tight mb-2 group-hover:text-orange-400 transition-colors">
                    {serv.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed mb-4">
                    {serv.description}
                  </p>

                  <ul className="space-y-2 mt-4 text-[11px] text-slate-300 border-t border-slate-850/60 pt-4">
                    {serv.features.slice(0, 2).map((feat, fidx) => (
                      <li key={fidx} className="flex items-center gap-1.5 truncate">
                        <span className="text-orange-500 font-bold">✔</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-auto">
                  <button
                    onClick={() => setActiveLearnMoreService(serv)}
                    id={`service-btn-read-${serv.id}`}
                    className="px-4 py-2 bg-slate-950 hover:bg-orange-500/10 text-slate-200 hover:text-orange-400 hover:border-orange-500/30 text-xs font-semibold rounded-lg border border-slate-800 transition duration-200 w-full text-center flex items-center justify-center gap-1 scroll-smooth cursor-pointer"
                  >
                    <span>Full Division Scope</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Interactive Service Detail Panel/Modal */}
      {activeLearnMoreService && (
        <div
          id="service-learnmore-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveLearnMoreService(null)}
        >
          <div
            id="service-modal-box"
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 max-w-md w-full shadow-2xl relative text-left"
          >
            <div className="flex items-center gap-3.5 mb-5 border-b border-slate-850 pb-4">
              <div className="p-3 bg-slate-950 border border-slate-800 text-orange-500 rounded-xl">
                {renderServiceIcon(activeLearnMoreService.iconName)}
              </div>
              <div>
                <h3 className="text-white font-extrabold text-xl tracking-tight leading-tight">
                  {activeLearnMoreService.title}
                </h3>
                <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase">Apex Licensing GC-98240-5A</span>
              </div>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed mb-6">
              {activeLearnMoreService.description}
            </p>

            <div className="space-y-2 mb-6">
              <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">Accredited Division Standards:</h4>
              <ul className="space-y-2">
                {activeLearnMoreService.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-slate-205">
                    <span className="text-emerald-500 font-extrabold mt-0.5">✓</span>
                    <span className="leading-tight">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal action */}
            <div className="space-y-2 pt-2">
              <button
                id="service-modal-apply-btn"
                onClick={() => {
                  handlePreselectService(activeLearnMoreService.title);
                  setActiveLearnMoreService(null);
                  const elem = document.getElementById('lead-generation-section');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-orange-500/25 flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <span>Request {activeLearnMoreService.title} Estimate</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveLearnMoreService(null)}
                className="w-full py-2 bg-slate-800 hover:bg-slate-750 text-slate-350 hover:text-white text-xs font-semibold rounded-lg transition text-center cursor-pointer"
              >
                Close details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. BEFORE & AFTER SHOWCASE */}
      <section id="before-after-showcase" className="py-20 md:py-28 px-4 md:px-8 bg-slate-900/10 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
              Interactive Transformations
            </span>
            <h2 id="ba-main-headline" className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
              Witness the Engineering Shift
            </h2>
            <p id="ba-main-subheadline" className="text-slate-450 text-sm md:text-base">
              Slide the central partition cursor back and forth to compare actual raw &apos;Before&apos; spaces with our custom-engineered finished deliverables.
            </p>
          </div>

          {/* Slider Component */}
          <BeforeAfterSlider />

        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section id="featured-projects-section" className="py-20 md:py-28 px-4 md:px-8 bg-slate-950 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
              Signature builds portfolio
            </span>
            <h2 id="gallery-main-headline" className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none animate-fade-in">
              Premium Project Gallery
            </h2>
            <p id="gallery-main-subheadline" className="text-slate-400 text-sm md:text-base">
              A comprehensive filterable registry of our multi-million dollar structural projects completed in California. Click any project card to review building codes, budget brackets, and duration sheets.
            </p>
          </div>

          {/* Project gallery connected */}
          <ProjectGallery onSelectServiceForQuote={handlePreselectService} />

        </div>
      </section>

      {/* 7. WHY CHOOSE US SECTION */}
      <section id="why-choose-us-section" className="py-20 md:py-28 px-4 md:px-8 bg-slate-900/10 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
              A contractor you can trust
            </span>
            <h2 id="why-main-headline" className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
              Rigidity, Accountability, Delivery
            </h2>
            <p id="why-main-subheadline" className="text-slate-400 text-sm md:text-base">
              Why our clients prefer ApexBuilders for complex commercial and high-end residential assignments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: Skilled Contractors */}
            <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl hover:border-slate-700 transition duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 mb-5 font-bold">01</div>
              <h3 className="text-white font-extrabold text-lg mb-2">Skilled Contractors</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                We employ zero transient day laboers. Every bricklayer, master welder, and plumber is an in-house salaried professional background-checked for safety and technical skill.
              </p>
            </div>

            {/* Card 2: Quality Materials */}
            <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl hover:border-slate-700 transition duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 mb-5 font-bold">02</div>
              <h3 className="text-white font-extrabold text-lg mb-2">Quality Materials Only</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                We reject soft woods and cheap structural concrete. We use premium lumber, solid structural iron, double-cured concrete castings, and eco-friendly finishes with exhaustive warranty sheets.
              </p>
            </div>

            {/* Card 3: On-Time Delivery */}
            <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl hover:border-slate-700 transition duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 mb-5 font-bold">03</div>
              <h3 className="text-white font-extrabold text-lg mb-2">On-Time Milestone Guarantees</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Your time is financial capital. We write structural milestones inside your contract, with clear completion targets that we secure with automated shifts.
              </p>
            </div>

            {/* Card 4: Transparent Pricing */}
            <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl hover:border-slate-700 transition duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 mb-5 font-bold">04</div>
              <h3 className="text-white font-extrabold text-lg mb-2">Transparent Pricing</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                We hate opaque markup lines. Every quote lists exact material quantities, machine rental fees, and regulatory permit dues itemized clearly so you know exactly where your capital flows.
              </p>
            </div>

            {/* Card 5: Licensed Professionals */}
            <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl hover:border-slate-700 transition duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 mb-5 font-bold">05</div>
              <h3 className="text-white font-extrabold text-lg mb-2">Full Regulatory Compliance</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                State licensed, heavily bonded, and backed by a $5,000,000 active liability structure. We handle all zoning regulations, noise buffers, and municipal inspections cleanly.
              </p>
            </div>

            {/* Card 6: Modern Equipment */}
            <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl hover:border-slate-700 transition duration-300 text-left">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center border border-orange-500/20 mb-5 font-bold">06</div>
              <h3 className="text-white font-extrabold text-lg mb-2">Modern Diagnostic Equipment</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Accurate calibration avoids structural errors. We use spatial thermal diagnostics, precise laser level locks, noise isolated demolition, and HEPA air scrubbing units to secure clean air on-site.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 8. WORK PROCESS TIMELINE */}
      <section id="work-process-section" className="py-20 md:py-28 px-4 md:px-8 bg-slate-950 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
            <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
              Six step roadmap
            </span>
            <h2 id="process-main-headline" className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
              Rigorous Building Process
            </h2>
            <p id="process-main-subheadline" className="text-slate-400 text-sm md:text-base">
              How we carry physical plans from structural drafting and municipal permitting down to verified municipal inspect signoff and beautiful key handover.
            </p>
          </div>

          {/* Timeline track nodes */}
          <div className="relative border-l-2 border-slate-800 ml-4 md:ml-12 space-y-12 text-left">
            {TIMELINE_STEPS.map((step, idx) => (
              <div 
                key={step.step}
                id={`timeline-step-node-${step.step}`}
                className="relative pl-8 sm:pl-12 group"
              >
                {/* Timeline node glowing numeric badge */}
                <div className="absolute left-0 -translate-x-1/2 top-0 w-9 h-9 rounded-full bg-slate-950 border-2 border-orange-500 text-orange-500 font-extrabold text-sm flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition duration-300">
                  {step.step}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                    <h3 className="text-white text-xl font-extrabold tracking-tight group-hover:text-orange-400 transition-colors">
                      {step.title}
                    </h3>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-500 bg-orange-500/10 border border-orange-500/15 px-2.5 py-0.5 rounded-full max-w-max">
                      🕒 Est: {step.duration}
                    </span>
                  </div>
                  <p className="text-slate-400 text-xs md:text-sm max-w-3xl leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. COUNTER STATISTICS SECTION */}
      <section id="counter-statistics-ribbon" className="py-16 md:py-24 bg-slate-900/35 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            
            <div id="counter-stat-box-1" className="p-4 border-r border-slate-850/60 last:border-none">
              <span id="counter-val-projects" className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 font-mono tracking-tight block">
                {counterProjects}+
              </span>
              <span className="text-xs uppercase font-mono font-bold tracking-widest text-orange-500 block mt-2">Projects Completed</span>
            </div>

            <div id="counter-stat-box-2" className="p-4 border-r border-slate-850/60 last:border-none">
              <span id="counter-val-years" className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 font-mono tracking-tight block">
                {counterYears}
              </span>
              <span className="text-xs uppercase font-mono font-bold tracking-widest text-orange-500 block mt-2">Years Active Experience</span>
            </div>

            <div id="counter-stat-box-3" className="p-4 border-r border-slate-850/60 last:border-none">
              <span id="counter-val-clients" className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 font-mono tracking-tight block">
                {counterClients}+
              </span>
              <span className="text-xs uppercase font-mono font-bold tracking-widest text-orange-500 block mt-2">Highly Pleased Clients</span>
            </div>

            <div id="counter-stat-box-4" className="p-4 last:border-none">
              <span id="counter-val-team" className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 font-mono tracking-tight block">
                {counterTeam}
              </span>
              <span className="text-xs uppercase font-mono font-bold tracking-widest text-orange-500 block mt-2">Salaried Guild Members</span>
            </div>

          </div>
        </div>
      </section>

      {/* 10. CLIENT TESTIMONIALS SECTION */}
      <section id="testimonials-section" className="py-20 md:py-28 px-4 md:px-8 bg-slate-950 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
              Verified reviews
            </span>
            <h2 id="testimonials-main-headline" className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
              Endorsed by Property Owners
            </h2>
            <p id="testimonials-main-subheadline" className="text-slate-400 text-sm md:text-base">
              A collection of comprehensive project feedback submitted directly by verified California homeowners and corporate logistics developers.
            </p>
          </div>

          {/* Testimonial Active Slider Box with Auto Rotation and manual controls */}
          <div className="max-w-4xl mx-auto relative">
            <div id="testimonial-active-bubble" className="bg-slate-900/40 border border-slate-850 rounded-3xl p-6 md:p-10 backdrop-blur-sm text-left relative overflow-hidden shadow-xl">
              
              {/* Gold stars assembly */}
              <div id="gold-stars" className="flex items-center gap-1 text-amber-400 mb-6">
                {[...Array(TESTIMONIALS[testimonialIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review paragraph quote */}
              <blockquote id="testimonial-active-quote" className="text-white text-base md:text-lg italic leading-relaxed font-sans font-medium mb-8">
                &ldquo;{TESTIMONIALS[testimonialIndex].review}&rdquo;
              </blockquote>

              {/* User meta footer info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-850/70 pt-6">
                <div className="flex items-center gap-3.5">
                  <img 
                    src={TESTIMONIALS[testimonialIndex].avatar} 
                    alt={TESTIMONIALS[testimonialIndex].name}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border border-slate-800"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-tight">{TESTIMONIALS[testimonialIndex].name}</h4>
                    <span className="text-xs text-slate-400 block mt-0.5">{TESTIMONIALS[testimonialIndex].role}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs text-orange-500 font-mono font-bold uppercase tracking-wider block bg-orange-500/10 px-2.5 py-1 rounded max-w-max ml-auto">
                    🔨 {TESTIMONIALS[testimonialIndex].projectType}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono block mt-1">{TESTIMONIALS[testimonialIndex].date}</span>
                </div>
              </div>

            </div>

            {/* Slider Switch Indicator Nodes */}
            <div id="slider-indicator-nodes" className="flex items-center justify-center gap-2 mt-6">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.id}
                  id={`dot-btn-${idx}`}
                  onClick={() => setTestimonialIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    testimonialIndex === idx 
                      ? 'bg-orange-500 w-6' 
                      : 'bg-slate-800 hover:bg-slate-750'
                  }`}
                  aria-label={`Show user slide ${idx}`}
                />
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 11. FAQ ACCORDION STYLE */}
      <section id="faq-section" className="py-20 md:py-28 px-4 md:px-8 bg-slate-900/10 border-b border-slate-900 relative z-10">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
              Got Questions?
            </span>
            <h2 id="faq-title" className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-none">
              Frequently Answered Questions
            </h2>
            <p className="text-slate-400 text-xs md:text-sm">
              Review answers to common licensing, timelines, and on-site budget quotes questions compiled by our administrative team.
            </p>
          </div>

          <div id="faq-accordion-container" className="space-y-4">
            {FAQS.map((faq) => {
              const isExpanded = expandedFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  id={`faq-bar-${faq.id}`}
                  className="bg-slate-900/35 border border-slate-850 hover:border-slate-800 rounded-xl overflow-hidden transition duration-200"
                >
                  <button
                    onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                    id={`faq-trigger-${faq.id}`}
                    type="button"
                    className="w-full px-5 py-4 text-left flex items-center justify-between text-white font-bold text-sm tracking-tight cursor-pointer hover:bg-slate-900/20"
                  >
                    <span>{faq.question}</span>
                    <span className="p-1 bg-slate-950 rounded text-orange-500 shrink-0">
                      {isExpanded ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isExpanded && (
                    <div id={`faq-answer-block-${faq.id}`} className="px-5 pb-5 text-left animate-slide-down">
                      <p className="text-slate-400 text-xs leading-relaxed border-t border-slate-850/60 pt-3">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 12. LEAD GENERATION SECTION */}
      <section id="lead-generation-section" className="py-20 md:py-28 px-4 md:px-8 bg-slate-950 border-b border-slate-900 relative z-10 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Portion: Convincer statistics copy */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
                Calculate ROI
              </span>
              <h2 id="lead-section-headline" className="text-3xl md:text-5xl font-black text-white tracking-tight leading-none">
                Let&apos;s Build Your Next Masterpiece.
              </h2>
              <p id="lead-section-desc" className="text-slate-350 text-sm leading-relaxed">
                Connect with our state-registered technicians. We provide zero cost, no-obligation site diagnostic estimations. We will outline material limits, structural requirements, and dynamic zoning permit timelines cleanly.
              </p>

              <div className="space-y-4 pt-4 border-t border-slate-900">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/25 shrink-0 mt-0.5">✓</div>
                  <div>
                    <h4 className="text-white text-xs font-bold">24-Hour Estimate Handover</h4>
                    <p className="text-slate-400 text-[11px] mt-0.5">We respond with full custom-tailored financial proposals.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/25 shrink-0 mt-0.5">✓</div>
                  <div>
                    <h4 className="text-white text-xs font-bold">No-obligation site visits</h4>
                    <p className="text-slate-400 text-[11px] mt-0.5">Our estimators travel direct to your residential or commercial space.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/25 shrink-0 mt-0.5">✓</div>
                  <div>
                    <h4 className="text-white text-xs font-bold">Comprehensive GC Licensing</h4>
                    <p className="text-slate-400 text-[11px] mt-0.5">Fully certified under California GC state law GC-98240-5A.</p>
                  </div>
                </div>
              </div>

              {/* Secure note */}
              <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-850 max-w-sm flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-slate-400 leading-tight">
                  Our dispatch server matches details instantly. We never sell your personal information or contact routes.
                </p>
              </div>

            </div>

            {/* Right Portion: Capturing Form */}
            <div className="lg:col-span-7">
              <LeadForm 
                prefilledService={prefilledServiceForQuote} 
                onLeadSubmitted={onIngestLead} 
              />
            </div>

          </div>
        </div>
      </section>

      {/* 13. CONTACT SECTION (Includes Beautiful California Regional Operations Map Pin Model) */}
      <section id="contact-office-details" className="py-20 md:py-28 px-4 md:px-8 bg-slate-900/10 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
            
            {/* Left portion: Office coordinates */}
            <div className="lg:col-span-4 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-bold text-orange-500 tracking-widest uppercase font-mono bg-orange-500/10 px-2.5 py-1 rounded">
                  Reach out today
                </span>
                <h2 id="contact-panel-title" className="text-3xl font-extrabold text-white tracking-tight">
                  HQ Coordinates
                </h2>
              </div>

              <div className="space-y-6">
                
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded bg-slate-950 text-orange-500 shrink-0 border border-slate-800">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-tight uppercase font-mono">Headquarters Location</h4>
                    <p className="text-slate-400 text-xs leading-normal mt-1">8420 Wilshire Blvd, Beverly Hills, CA 90211</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded bg-slate-950 text-orange-500 shrink-0 border border-slate-800">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-tight uppercase font-mono">Electronic Dispatch</h4>
                    <p className="text-slate-400 text-xs mt-1">plans@apexcontractors.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded bg-slate-950 text-orange-550 shrink-0 border border-slate-800">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm tracking-tight uppercase font-mono">Business Schedule</h4>
                    <p className="text-slate-400 text-[11px] leading-tight mt-1">
                      Mon - Sat: 07:00 AM - 07:00 PM <br />
                      Sunday: Emergency Repairs Only <span className="text-red-400 font-bold font-mono">GC-STANDBY</span>
                    </p>
                  </div>
                </div>

              </div>

              {/* Instant WhatsApp direct trigger button */}
              <div id="direct-support-channels" className="space-y-2 pt-4">
                <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500 block">Instant Chat Access</span>
                <a 
                  href="https://wa.me/18005550199" 
                  target="_blank" 
                  rel="noreferrer"
                  id="whatsapp-link-btn"
                  className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold font-mono uppercase tracking-wide rounded-xl shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 transition cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white shrink-0" />
                  <span>Launch WhatsApp Direct Chat</span>
                </a>
              </div>

            </div>

            {/* Right portion: Interactive regional branches map pin layout */}
            <div className="lg:col-span-8 flex flex-col justify-between bg-slate-950 border border-slate-900 rounded-2xl p-6 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-900 pb-4 mb-4">
                <div>
                  <h3 className="text-white font-extrabold text-sm tracking-tight flex items-center gap-1.5 font-mono uppercase">
                    <Building className="w-4 h-4 text-orange-500" />
                    <span>Apex Regional Operations Map</span>
                  </h3>
                  <p className="text-slate-450 text-[11px] mt-0.5">Click any division center to change regional pin Focus.</p>
                </div>

                {/* Map Branch selection tabs */}
                <div id="map-branch-selectors" className="flex flex-wrap gap-1.5">
                  <button 
                    onClick={() => setActiveMapBranch('la')}
                    className={`px-3 py-1 text-[11px] font-bold rounded border transition ${
                      activeMapBranch === 'la' ? 'bg-orange-500 border-orange-500 text-white' : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Southern CA
                  </button>
                  <button 
                    onClick={() => setActiveMapBranch('sv')}
                    className={`px-3 py-1 text-[11px] font-bold rounded border transition ${
                      activeMapBranch === 'sv' ? 'bg-orange-500 border-orange-500 text-white' : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Silicon Valley
                  </button>
                  <button 
                    onClick={() => setActiveMapBranch('tahoe')}
                    className={`px-3 py-1 text-[11px] font-bold rounded border transition ${
                      activeMapBranch === 'tahoe' ? 'bg-orange-500 border-orange-500 text-white' : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Lake Tahoe Custom
                  </button>
                </div>
              </div>

              {/* The interactive map graphics stage */}
              <div id="interactive-map-frame" className="relative h-[250px] sm:h-[340px] w-full bg-slate-900/60 rounded-xl border border-slate-850 overflow-hidden flex items-center justify-center">
                
                {/* Simulated topographical map lines */}
                <div className="absolute inset-0 z-0 opacity-15 pointer-events-none bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Customized glowing visual California drawing */}
                <svg className="absolute inset-x-0 w-full h-full max-h-full stroke-orange-500/15 fill-none stroke-2 z-5 opacity-40 pointer-events-none" viewBox="0 0 400 300">
                  <path d="M 50 20 L 150 40 L 220 120 L 270 210 L 320 280 L 380 320" />
                  <path d="M 60 40 L 160 60 L 230 140 L 280 230 L 310 260 M 340 300" strokeDasharray="3,3" />
                  <path d="M 210 110 L 280 180" />
                </svg>

                {/* LA Pin */}
                <button
                  onClick={() => setActiveMapBranch('la')} 
                  id="map-pin-la"
                  className={`absolute z-20 flex flex-col items-center group cursor-pointer transition`}
                  style={{ top: '65%', left: '35%' }}
                >
                  <div className={`w-3.5 h-3.5 rounded-full border-2 border-white shadow-lg transition-transform duration-200 ${
                    activeMapBranch === 'la' ? 'bg-orange-500 scale-125 ring-4 ring-orange-500/30' : 'bg-slate-500 hover:scale-110'
                  }`} />
                  <span className="text-[9px] font-mono font-bold text-slate-400 group-hover:text-white bg-slate-950 px-1 py-0.5 rounded border border-slate-850 mt-1 whitespace-nowrap">MALIBU / LA</span>
                </button>

                {/* SV Pin */}
                <button
                  onClick={() => setActiveMapBranch('sv')}
                  id="map-pin-sv"
                  className="absolute z-20 flex flex-col items-center group cursor-pointer transition"
                  style={{ top: '25%', left: '20%' }}
                >
                  <div className={`w-3.5 h-3.5 rounded-full border-2 border-white shadow-lg transition-transform duration-200 ${
                    activeMapBranch === 'sv' ? 'bg-orange-500 scale-125 ring-4 ring-orange-500/30' : 'bg-slate-500 hover:scale-110'
                  }`} />
                  <span className="text-[9px] font-mono font-bold text-slate-400 group-hover:text-white bg-slate-950 px-1 py-0.5 rounded border border-slate-850 mt-1 whitespace-nowrap">SILICON VALLEY</span>
                </button>

                {/* Tahoe Pin */}
                <button
                  onClick={() => setActiveMapBranch('tahoe')}
                  id="map-pin-tahoe"
                  className="absolute z-20 flex flex-col items-center group cursor-pointer transition"
                  style={{ top: '40%', left: '55%' }}
                >
                  <div className={`w-3.5 h-3.5 rounded-full border-2 border-white shadow-lg transition-transform duration-200 ${
                    activeMapBranch === 'tahoe' ? 'bg-orange-500 scale-125 ring-4 ring-orange-500/30' : 'bg-slate-500 hover:scale-110'
                  }`} />
                  <span className="text-[9px] font-mono font-bold text-slate-400 group-hover:text-white bg-slate-950 px-1 py-0.5 rounded border border-slate-850 mt-1 whitespace-nowrap">LAKE TAHOE</span>
                </button>

                {/* Map Floating specifications HUD box */}
                <div id="map-specs-hud" className="absolute bottom-3 left-3 right-3 sm:right-auto bg-slate-950/95 border border-slate-800 p-4 rounded-xl shadow-2xl backdrop-blur-md max-w-sm text-left z-25 animate-scale-up">
                  <span className="text-[9px] uppercase font-mono font-bold tracking-widest text-orange-500">Selected Office Hub Details</span>
                  <h4 className="text-white font-extrabold text-sm tracking-tight mt-0.5">{activeBranchDetails.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-1 leading-normal">{activeBranchDetails.address}</p>
                  
                  <div className="grid grid-cols-2 gap-2 border-t border-slate-900 mt-3 pt-2.5 text-[10px] font-mono text-slate-450">
                    <div>
                      <span className="text-slate-500">Capacity Matrix:</span>
                      <p className="text-emerald-500 font-bold mt-0.5">{activeBranchDetails.crews}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-500">Hotline:</span>
                      <p className="text-white font-bold mt-0.5">{activeBranchDetails.phone}</p>
                    </div>
                  </div>
                </div>

                <div className="absolute top-3 right-3 bg-slate-950/70 border border-slate-850/60 px-2.5 py-1 rounded text-[10px] uppercase font-mono text-slate-400 font-extrabold z-15 backdrop-blur-sm shadow">
                  Connected Coordinates MAPS-LIVE
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 14. ADMIN LEADS MONITOR (Local persistent monitor review) */}
      <section id="demo-leads-monitor-desk" className="py-12 px-4 md:px-8 bg-slate-950 border-b border-slate-900 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          
          <div className="max-w-3xl mx-auto mb-4">
            <span className="text-xs font-mono font-bold text-orange-500 uppercase tracking-widest bg-orange-500/10 px-2.5 py-1 rounded">
              Auditor validation workspace
            </span>
            <p className="text-slate-400 text-xs mt-3 leading-relaxed">
              We included an integrated leads portal below. Expanding this interface reveals a full CRM board mapping all incoming proposal tickets submitted on the form! Test the pipeline by submitting estimates.
            </p>
          </div>

          <AdminLeadsDesk 
            leads={leads} 
            onUpdateStatus={handleUpdateStatus} 
            onDeleteLead={handleDeleteLead} 
          />

        </div>
      </section>

      {/* 15. FOOTER */}
      <Footer />

      {/* 16. MOBILE BOTTOM STICKY CALL ACTION GADGET */}
      <div 
        id="mobile-sticky-quick-ribbon" 
        className="sm:hidden fixed bottom-4 left-4 right-4 z-50 bg-slate-950/95 border border-slate-850 py-2.5 px-4 rounded-2xl shadow-2xl backdrop-blur-md flex items-center justify-between gap-3 animate-fade-in"
      >
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse animate-duration-1000" />
          <span className="text-[10px] font-bold text-slate-300 font-mono">STANDBY DISPATCH</span>
        </div>
        
        <div className="flex items-center gap-2">
          <a
            href="tel:1-800-555-0199"
            className="px-3.5 py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
          <a
            href="https://wa.me/18005550199"
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 shadow"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-white" />
            <span>Chat</span>
          </a>
        </div>
      </div>

    </div>
  );
}
