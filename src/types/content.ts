// Core content model types for site scaffolding
export interface Feature {
  title: string;
  description: string;
  icon?: string; // name or URL
  highlight?: boolean;
}

export interface ProcessStep {
  order: number;
  title: string;
  description: string;
  icon?: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string; // absolute (https://missionmb.com/...) or public path
  width?: number; // optional intrinsic dimensions for optimization
  height?: number;
  alt?: string;
  caption?: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order?: number;
}

export interface ArticleMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO
  category: string;
  readMinutes: number;
  cover?: string;
}
