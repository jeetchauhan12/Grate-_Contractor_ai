/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamic map to Lucide icons
  features: string[];
}

export interface BeforeAfterProject {
  id: string;
  title: string;
  category: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  details: {
    duration: string;
    budget: string;
    scope: string;
  };
}

export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Renovation' | 'Roofing' | 'Interior Design';
  location: string;
  budgetRange: string;
  completionTime: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  projectType: string;
  rating: number;
  review: string;
  avatar: string;
  date: string;
}

export interface Lead {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  projectBudget: string;
  message: string;
  status: 'new' | 'contacted' | 'scheduled' | 'joined';
  createdAt: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface TimelineStep {
  step: number;
  title: string;
  description: string;
  duration: string;
}

export interface TrustBadge {
  title: string;
  subtitle: string;
  description: string;
}
