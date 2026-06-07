/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SERVICES } from '../data';
import { Lead } from '../types';
import { Send, CheckCircle, Flame, ShieldAlert, Award, FileSpreadsheet } from 'lucide-react';

interface LeadFormProps {
  prefilledService: string;
  onLeadSubmitted: (newLead: Lead) => void;
}

export default function LeadForm({ prefilledService, onLeadSubmitted }: LeadFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState('');
  const [projectBudget, setProjectBudget] = useState('');
  const [message, setMessage] = useState('');
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [activeFormType, setActiveFormType] = useState<'quote' | 'inspection'>('quote');

  // Handle service prefilling when user clicks from another section (e.g. Gallery spec)
  useEffect(() => {
    if (prefilledService) {
      // Find matching service title or id
      const found = SERVICES.find(
        s => s.title.toLowerCase() === prefilledService.toLowerCase() || 
             s.id.toLowerCase() === prefilledService.toLowerCase()
      );
      if (found) {
        setServiceRequired(found.title);
      } else {
        // Fallback to strict category title
        const matchesCategory = SERVICES.some(s => s.title.includes(prefilledService));
        if (matchesCategory) {
          const match = SERVICES.find(s => s.title.includes(prefilledService));
          if (match) setServiceRequired(match.title);
        } else {
          setServiceRequired(prefilledService);
        }
      }
    }
  }, [prefilledService]);

  const budgetOptions = [
    "Under $15,000",
    "$15,000 - $35,000",
    "$35,000 - $75,000",
    "$75,000 - $150,000",
    "$150,000 - $300,000",
    "Over $300,000"
  ];

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!fullName.trim()) tempErrors.fullName = 'Full Name is required';
    if (!phone.trim()) {
      tempErrors.phone = 'Phone Number is required';
    } else if (!/^[+]?[0-9\s-]{7,15}$/.test(phone.trim())) {
      tempErrors.phone = 'Please provide a valid phone number';
    }
    if (!email.trim()) {
      tempErrors.email = 'Email Address is required';
    } else if (!/\S+@\S+\.\S+/.test(email.trim())) {
      tempErrors.email = 'Please provide a valid email';
    }
    if (!serviceRequired) tempErrors.serviceRequired = 'Please select a service';
    if (!projectBudget) tempErrors.projectBudget = 'Please select a budget range';
    if (!message.trim()) tempErrors.message = 'Please provide brief project goals';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate server side ingestion latency
    setTimeout(() => {
      const newLeadObj: Lead = {
        id: 'L-' + Math.floor(100000 + Math.random() * 900000),
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        serviceRequired,
        projectBudget,
        message: message.trim() + (activeFormType === 'inspection' ? ' [REQ: SADDLE INSPECTION]' : ''),
        status: 'new',
        createdAt: new Date().toISOString()
      };

      // Ingest lead
      onLeadSubmitted(newLeadObj);

      setIsSubmitting(false);
      setSubmitSuccess(true);

      // Reset Form fields
      setFullName('');
      setPhone('');
      setEmail('');
      setServiceRequired('');
      setProjectBudget('');
      setMessage('');
      setErrors({});

      // Auto clear success notice in 6 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 6000);
    }, 1200);
  };

  return (
    <div id="lead-capture-card" className="w-full bg-[#1E293B] border border-white/10 rounded-sm p-6 md:p-8 shadow-2xl relative overflow-hidden">
      {/* Decorative accent background glows */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Mode Selector Tabs */}
      <div id="form-mode-tabs" className="grid grid-cols-2 p-1.5 bg-slate-950 rounded-sm mb-6 border border-slate-800 max-w-sm mx-auto">
        <button
          type="button"
          onClick={() => setActiveFormType('quote')}
          className={`py-2 text-xs md:text-sm font-bold rounded-sm transition-all ${
            activeFormType === 'quote'
              ? 'bg-[#F97316] text-white shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Request Free Quote
        </button>
        <button
          type="button"
          onClick={() => setActiveFormType('inspection')}
          className={`py-2 text-xs md:text-sm font-bold rounded-sm transition-all ${
            activeFormType === 'inspection'
              ? 'bg-[#F97316] text-white shadow'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Schedule On-Site Inspection
        </button>
      </div>

      <div className="text-center mb-8">
        <h3 className="text-2xl font-extrabold text-white tracking-tight">
          {activeFormType === 'quote' 
            ? 'Generate Your Detailed Estimate' 
            : 'Lock In Your Certified Site Visit'}
        </h3>
        <p className="text-slate-400 text-sm mt-1 max-w-md mx-auto">
          {activeFormType === 'quote'
            ? 'Submit details below to receive a free, complete itemized budget proposal within 24 hours.'
            : 'Choose your desired service. One of our field estimators will align schedule options with you.'}
        </p>
      </div>

      {submitSuccess ? (
        <div id="form-success-container" className="py-8 text-center flex flex-col items-center justify-center animate-scale-up">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20 mb-4 shadow-lg shadow-emerald-500/5">
            <CheckCircle className="w-9 h-9" />
          </div>
          <h4 className="text-xl font-extrabold text-white tracking-tight">Inbound Proposal Queued!</h4>
          <p className="text-slate-300 text-sm max-w-sm mt-2 leading-relaxed">
            Thank you! Your reference sheet has been cataloged. Our estimators are mapping item costs and will call you shortly.
          </p>
          <div className="mt-6 p-4 bg-slate-950/60 rounded-xl border border-slate-800 text-left text-xs max-w-md w-full">
            <div className="flex items-center gap-2 text-orange-500 font-semibold mb-1">
              <ShieldAlert className="w-4 h-4" />
              <span>Real-Time Ingestion Testing:</span>
            </div>
            <p className="text-slate-400 leading-normal font-sans">
              Since this app runs locally in full fidelity, we have persisted this lead to your <strong>Admin Leads Desk</strong> at the bottom of the page! Switch tabs to inspect it or mock follow-up pipelines.
            </p>
          </div>
          <button
            onClick={() => setSubmitSuccess(false)}
            className="mt-6 text-orange-500 hover:text-orange-400 text-xs font-bold underline transition"
          >
            Submit another query
          </button>
        </div>
      ) : (
        <form id="contractor-lead-form" onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Full Name */}
            <div className="flex flex-col text-left">
              <label htmlFor="fullName" className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span>Your Name</span>
                <span className="text-orange-500">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Benjamin Vance"
                className={`px-4 py-3 bg-slate-950 border rounded-xl text-white text-sm focus:outline-none focus:ring-1 transition ${
                  errors.fullName 
                    ? 'border-red-500 focus:ring-red-500/50' 
                    : 'border-slate-800 focus:border-orange-500 focus:ring-orange-500/50'
                }`}
              />
              {errors.fullName && (
                <span className="text-red-500 text-[11px] mt-1">{errors.fullName}</span>
              )}
            </div>

            {/* Phone Number */}
            <div className="flex flex-col text-left">
              <label htmlFor="phone" className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span>Phone Number</span>
                <span className="text-orange-500">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(555) 019-2834"
                className={`px-4 py-3 bg-slate-950 border rounded-xl text-white text-sm focus:outline-none focus:ring-1 transition ${
                  errors.phone 
                    ? 'border-red-500 focus:ring-red-500/50' 
                    : 'border-slate-800 focus:border-orange-500 focus:ring-orange-500/50'
                }`}
              />
              {errors.phone && (
                <span className="text-red-500 text-[11px] mt-1">{errors.phone}</span>
              )}
            </div>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Email Address */}
            <div className="flex flex-col text-left">
              <label htmlFor="email" className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span>Email Address</span>
                <span className="text-orange-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="bvance@vanguardlog.com"
                className={`px-4 py-3 bg-slate-950 border rounded-xl text-white text-sm focus:outline-none focus:ring-1 transition ${
                  errors.email 
                    ? 'border-red-500 focus:ring-red-500/50' 
                    : 'border-slate-800 focus:border-orange-500 focus:ring-orange-500/50'
                }`}
              />
              {errors.email && (
                <span className="text-red-500 text-[11px] mt-1">{errors.email}</span>
              )}
            </div>

            {/* Service Selection */}
            <div className="flex flex-col text-left">
              <label htmlFor="serviceRequired" className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                <span>Service Category</span>
                <span className="text-orange-500">*</span>
              </label>
              <select
                id="serviceRequired"
                name="serviceRequired"
                value={serviceRequired}
                onChange={(e) => setServiceRequired(e.target.value)}
                className={`px-4 py-3 bg-slate-950 border rounded-xl text-slate-200 text-sm focus:outline-none focus:ring-1 transition appearance-none cursor-pointer ${
                  errors.serviceRequired 
                    ? 'border-red-500 focus:ring-red-500/50' 
                    : 'border-slate-800 focus:border-orange-500 focus:ring-orange-500/50'
                }`}
              >
                <option value="">Select Service Scope...</option>
                {SERVICES.map(s => (
                  <option key={s.id} value={s.title}>{s.title}</option>
                ))}
              </select>
              {errors.serviceRequired && (
                <span className="text-red-500 text-[11px] mt-1">{errors.serviceRequired}</span>
              )}
            </div>

          </div>

          {/* Budget tier */}
          <div className="flex flex-col text-left">
            <label htmlFor="projectBudget" className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <span>Estimated Project Investment Scope</span>
              <span className="text-orange-500">*</span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {budgetOptions.map(option => (
                <button
                  key={option}
                  id={`budget-opt-${option.replace(/[\s$,+:-]/g, '').toLowerCase()}`}
                  type="button"
                  onClick={() => setProjectBudget(option)}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg border text-center transition ${
                    projectBudget === option
                      ? 'bg-orange-500/20 border-orange-500 text-orange-400'
                      : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            {errors.projectBudget && (
              <span className="text-red-500 text-[11px] mt-1.5">{errors.projectBudget}</span>
            )}
          </div>

          {/* Project Goals / Text Message */}
          <div className="flex flex-col text-left">
            <label htmlFor="message" className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <span>Outline Project Scope Details</span>
              <span className="text-orange-500">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="E.g., Remodeling a 150 sq.ft kitchen, looking to remove a single load-bearing partition wall to expand our peninsula countertops..."
              className={`px-4 py-3 bg-slate-950 border rounded-xl text-white text-sm focus:outline-none focus:ring-1 transition resize-none ${
                errors.message 
                  ? 'border-red-500 focus:ring-red-500/50' 
                  : 'border-slate-800 focus:border-orange-500 focus:ring-orange-500/50'
              }`}
            />
            {errors.message && (
              <span className="text-red-500 text-[11px] mt-1">{errors.message}</span>
            )}
          </div>

          {/* CTA Submit button */}
          <button
            type="submit"
            id="form-submit-btn"
            disabled={isSubmitting}
            className="w-full py-4 bg-[#F97316] hover:bg-[#ea580c] text-white font-bold text-sm tracking-wide uppercase rounded-sm shadow-lg shadow-orange-95/20 flex items-center justify-center gap-2.5 transition duration-300 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>
                  {activeFormType === 'quote' 
                    ? 'Request Estimate Proposal Now' 
                    : 'Schedule On-Site Inspection'}
                </span>
              </>
            )}
          </button>

          {/* Extra Guarantees bottom badges */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-850 text-slate-500 text-[9px] font-semibold uppercase tracking-wider text-center">
            <div className="flex items-center justify-center gap-1">
              <Award className="w-3.5 h-3.5 text-orange-500/70" />
              <span>Free Consultation</span>
            </div>
            <div className="flex items-center justify-center gap-1 border-x border-slate-850">
              <Flame className="w-3.5 h-3.5 text-orange-500/70" />
              <span>Surgical Cleanliness</span>
            </div>
            <div className="flex items-center justify-center gap-1">
              <FileSpreadsheet className="w-3.5 h-3.5 text-orange-500/70" />
              <span>Full compliance blueprint</span>
            </div>
          </div>

        </form>
      )}
    </div>
  );
}
