import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Step {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  initials: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface HelpCategory {
  title: string;
  description: string;
  icon: LucideIcon;
  slug: string;
}

export interface HelpArticle {
  title: string;
  slug: string;
  category: string;
  views: number;
  lastUpdated: string;
  content: string; // HTML string for rich text content
}