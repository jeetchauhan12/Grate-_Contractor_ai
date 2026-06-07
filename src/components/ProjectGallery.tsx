/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FEATURED_PROJECTS } from '../data';
import { Project } from '../types';
import { MapPin, DollarSign, Clock, X, Calculator, ArrowRight, Layers } from 'lucide-react';

interface ProjectGalleryProps {
  onSelectServiceForQuote: (serviceName: string) => void;
}

export default function ProjectGallery({ onSelectServiceForQuote }: ProjectGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const categories = ['All', 'Residential', 'Commercial', 'Renovation', 'Roofing', 'Interior Design'];

  const filteredProjects = selectedCategory === 'All'
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter(p => p.category === selectedCategory);

  const handleApplySimilarQuote = (project: Project) => {
    setLightboxProject(null);
    onSelectServiceForQuote(project.category);
    // Smooth scroll to the contact form
    const elem = document.getElementById('lead-generation-section');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="project-gallery-masonry" className="w-full">
      {/* Category Tabs */}
      <div id="gallery-category-chips" className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2.5 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`filter-btn-${cat.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 md:px-5 py-2 text-xs md:text-sm font-semibold rounded-full border transition-all duration-300 ${
              selectedCategory === cat
                ? 'bg-slate-900 border-orange-500 text-orange-500 shadow-md shadow-orange-500/5'
                : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry-style Grid */}
      <div id="masonry-project-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {filteredProjects.map((project, idx) => (
          <div
            key={project.id}
            id={`project-card-${project.id}`}
            onClick={() => setLightboxProject(project)}
            className="group relative bg-slate-900/35 border border-slate-800/80 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-orange-500/5 hover:border-slate-700/80 transition-all duration-500"
          >
            {/* Project Image Enclosure with responsive zoom */}
            <div className="relative overflow-hidden aspect-[4/3] w-full">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent z-10 opacity-70 group-hover:opacity-60 transition-opacity duration-300" />
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transform scale-100 group-hover:scale-108 transition-transform duration-700 ease-out"
              />
              
              {/* Category Floating Tag */}
              <span className="absolute top-4 left-4 z-20 bg-slate-950/90 text-orange-500 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded border border-orange-500/20 backdrop-blur-sm shadow-md">
                {project.category}
              </span>

              {/* View Overlay Button */}
              <div className="absolute inset-0 flex items-center justify-center z-25 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-lg shadow-lg shadow-orange-500/20 tracking-wider flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span>View Project Specs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>

            {/* Project Short Meta details below image */}
            <div className="p-5 text-left relative">
              <div className="flex items-center gap-1 text-slate-400 text-xs mb-1">
                <MapPin className="w-3.5 h-3.5 text-orange-500/80" />
                <span>{project.location}</span>
              </div>
              <h4 className="text-white font-bold text-lg leading-tight tracking-tight mb-2 group-hover:text-orange-400 transition-colors duration-300">
                {project.title}
              </h4>
              <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed mb-4">
                {project.description}
              </p>

              {/* Mini Spec Badges */}
              <div className="grid grid-cols-2 gap-2 border-t border-slate-800/60 pt-3.5 text-[11px] text-slate-400 font-mono">
                <div className="flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="truncate">{project.budgetRange}</span>
                </div>
                <div className="flex items-center gap-1 justify-end">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>{project.completionTime}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox / Specification Modal View */}
      {lightboxProject && (
        <div
          id="project-lightbox-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-slate-950/90 backdrop-blur-md animate-fade-in"
          onClick={() => setLightboxProject(null)}
        >
          <div
            id="lightbox-content-box"
            onClick={(e) => e.stopPropagation()}
            className="relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl animate-scale-up"
          >
            {/* Modal Close Button */}
            <button
              id="lightbox-close-btn"
              onClick={() => setLightboxProject(null)}
              className="absolute top-4 right-4 z-45 p-2 bg-slate-950/80 text-slate-300 hover:text-white rounded-full border border-slate-800 backdrop-blur-sm hover:scale-105 transition-all duration-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Portion: High Res Image */}
            <div className="md:w-1/2 relative bg-slate-950 flex items-center justify-center min-h-[250px] md:min-h-[450px]">
              <img
                src={lightboxProject.image}
                alt={lightboxProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-4 left-4 z-10 bg-slate-950/90 text-xs font-bold text-orange-500 uppercase px-3 py-1.5 rounded border border-orange-500/20 backdrop-blur-sm">
                📁 {lightboxProject.category} Project
              </span>
            </div>

            {/* Right Portion: Full Specs */}
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
              <div className="text-left">
                <div className="flex items-center gap-1 text-slate-400 text-sm mb-1">
                  <MapPin className="w-4 h-4 text-orange-500" />
                  <span>{lightboxProject.location}</span>
                </div>
                <h3 id="lightbox-project-title" className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-4">
                  {lightboxProject.title}
                </h3>
                <p id="lightbox-project-desc" className="text-slate-300 text-sm leading-relaxed mb-6">
                  {lightboxProject.description}
                </p>

                {/* Highly structured detailed spec list */}
                <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800/60 space-y-3.5 mb-6">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-slate-500 mb-2">Build Verification Details</h4>
                  
                  <div className="flex justify-between items-center text-xs border-b border-slate-800/40 pb-2">
                    <span className="text-slate-400 flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-500" /> Contract Budget Range
                    </span>
                    <span id="lb-spec-budget" className="text-white font-semibold font-mono">{lightboxProject.budgetRange}</span>
                  </div>

                  <div className="flex justify-between items-center text-xs border-b border-slate-800/40 pb-2">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-blue-400" /> Total Duration
                    </span>
                    <span id="lb-spec-duration" className="text-white font-semibold">{lightboxProject.completionTime}</span>
                  </div>

                  <div className="flex justify-between items-center text-xs pb-1">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-orange-500" /> Compliance Code
                    </span>
                    <span id="lb-spec-status" className="text-emerald-500 font-semibold font-mono uppercase bg-emerald-500/10 px-2 py-0.5 rounded text-[10px]">
                      Passed & Handed Over
                    </span>
                  </div>
                </div>
              </div>

              {/* Conversion Buttons at bottom of popup */}
              <div className="space-y-2 mt-auto">
                <button
                  id="lightbox-cta-btn"
                  onClick={() => handleApplySimilarQuote(lightboxProject)}
                  className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-600/30 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Request Similar Custom Service</span>
                </button>
                <button
                  id="lightbox-close-text-btn"
                  onClick={() => setLightboxProject(null)}
                  className="w-full py-2.5 bg-slate-800 hover:bg-slate-700/80 text-slate-300 hover:text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Back to Contractor Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
