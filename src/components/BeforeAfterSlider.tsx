/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { BEFORE_AFTER_PROJECTS } from '../data';
import { ChevronLeft, ChevronRight, Calculator, Calendar, Compass, Layers } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [activeTab, setActiveTab] = useState(BEFORE_AFTER_PROJECTS[0].id);
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 percent
  const [isDragging, setIsDragging] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const activeProject = BEFORE_AFTER_PROJECTS.find(p => p.id === activeTab) || BEFORE_AFTER_PROJECTS[0];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  // Automated gentle swing on tab change to show sliding capability
  useEffect(() => {
    setSliderPosition(50);
    const timeouts = [
      setTimeout(() => setSliderPosition(45), 250),
      setTimeout(() => setSliderPosition(55), 500),
      setTimeout(() => setSliderPosition(50), 750)
    ];
    return () => timeouts.forEach(t => clearTimeout(t));
  }, [activeTab]);

  return (
    <div id="before-after-showcase-container" className="w-full">
      {/* Tab Switcher */}
      <div id="ba-category-tabs" className="flex flex-wrap items-center justify-center gap-2 mb-8 bg-slate-900/40 p-1.5 rounded-xl border border-slate-800 max-w-3xl mx-auto">
        {BEFORE_AFTER_PROJECTS.map((project) => (
          <button
            key={project.id}
            id={`tab-btn-${project.id}`}
            onClick={() => setActiveTab(project.id)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
              activeTab === project.id
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            {project.category}
          </button>
        ))}
      </div>

      {/* Main Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Interactive Slider Box */}
        <div className="lg:col-span-8 flex flex-col">
          <div 
            ref={containerRef}
            id={`slider-container-${activeProject.id}`}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            className="relative h-[280px] sm:h-[400px] md:h-[480px] w-full rounded-2xl overflow-hidden cursor-ew-resize border border-slate-800 select-none bg-slate-950 group"
          >
            {/* After Image (Base) */}
            <img 
              src={activeProject.afterImage} 
              alt={`${activeProject.title} After`}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            {/* After Banner/Label */}
            <span id="after-badge" className="absolute right-4 bottom-4 z-20 bg-emerald-500/90 text-white font-semibold text-xs tracking-wider uppercase px-3 py-1.5 rounded border border-emerald-400/30 shadow-md backdrop-blur-sm pointer-events-none">
              After Renovation
            </span>

            {/* Before Image (Overlay clipped from right side) */}
            <img 
              src={activeProject.beforeImage} 
              alt={`${activeProject.title} Before`}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{ 
                clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` 
              }}
            />
            {/* Before Banner/Label */}
            <span id="before-badge" className="absolute left-4 bottom-4 z-20 bg-slate-900/90 text-white font-semibold text-xs tracking-wider uppercase px-3 py-1.5 rounded border border-slate-700/30 shadow-md backdrop-blur-sm pointer-events-none">
              Before
            </span>

            {/* The Slit Split Line */}
            <div 
              id="slider-split-line"
              className="absolute top-0 bottom-0 w-1 bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)] z-30 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Drag controller knob */}
              <div id="slider-handle-knob" className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-orange-500 border-4 border-slate-950 flex items-center justify-center text-white shadow-xl shadow-orange-500/30 group-hover:scale-110 transition-transform duration-200">
                <ChevronLeft className="w-3.5 h-3.5 -mr-1" />
                <ChevronRight className="w-3.5 h-3.5 -ml-1" />
              </div>
            </div>

            {/* Interactive Overlay Callout */}
            <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-slate-950/80 to-transparent p-4 flex justify-between items-center z-10 pointer-events-none">
              <span className="text-sm font-semibold text-white tracking-wide uppercase drop-shadow-md">
                Interactive Showcase
              </span>
              <span className="text-xs text-orange-200 drop-shadow-md hidden sm:inline-flex bg-orange-500/20 px-2.5 py-1 rounded-full border border-orange-500/30">
                ↕ Slide bar to compare transformation
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Specifications & Core Details */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-orange-500 tracking-wider uppercase bg-orange-500/10 px-2.5 py-1 rounded">
                {activeProject.category}
              </span>
              <span className="text-xs font-mono text-slate-400">
                Project Ref: #{activeProject.id}
              </span>
            </div>
            
            <h3 id="ba-project-title" className="text-2xl font-bold text-white tracking-tight mb-3">
              {activeProject.title}
            </h3>
            
            <p id="ba-project-desc" className="text-slate-300 text-sm leading-relaxed mb-6">
              {activeProject.description}
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-slate-800 text-orange-500 shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Project Duration</h4>
                  <p id="ba-spec-duration" className="text-white text-sm font-medium">{activeProject.details.duration}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-slate-800 text-emerald-500 shrink-0">
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Investment Range</h4>
                  <p id="ba-spec-budget" className="text-white text-sm font-medium">{activeProject.details.budget}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded bg-slate-800 text-blue-400 shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Comprehensive Scope</h4>
                  <p id="ba-spec-scope" className="text-white text-sm leading-tight text-xs mt-0.5">{activeProject.details.scope}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-5 mt-auto">
            <a 
              href="#lead-generation-section" 
              className="inline-flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold text-sm rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
            >
              <span>Verify Estimates For Your Space</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
