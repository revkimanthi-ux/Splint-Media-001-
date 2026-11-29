export type Page =
  | 'home'
  | 'about'
  | 'services'
  | 'products'
  | 'portfolio'
  | 'news'
  | 'contact'
  | 'faq'
  | 'sitemap'
  | 'admin'
  // Legacy aliases preserved for backward compatibility with saved CMS slides
  | 'courses'
  | 'admissions'
  | 'gallery';

export interface HeaderConfig {
  tel: string;
  admissionsOpen: string;
  email?: string;
  address?: string;
  facebook: string;
  instagram: string;
  whatsapp: string;
  tiktok?: string;
  logoText: string;
  logoSubtitle: string;
}

export interface CarouselSlide {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaPage: Page;
  secondaryCtaText?: string;
  secondaryCtaPage?: Page;
}

export interface ServiceDivision {
  id: string;
  code: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  overview: string;
  services: string[];
  deliverables: string[];
  imageUrl: string;
}

export type ProductCategory =
  | 'Computers & Laptops'
  | 'Computer Accessories'
  | 'Recording Equipment'
  | 'Audio Interfaces'
  | 'Digital Mixing Consoles'
  | 'Speakers & Subwoofers'
  | 'Amplifiers'
  | 'Microphones'
  | 'Studio Monitors'
  | 'Audio Accessories';

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  mode: 'Sales' | 'Hire' | 'Sales & Hire';
  summary: string;
  highlights: string[];
  imageUrl: string;
}

export interface EquipmentHirePackage {
  id: string;
  name: string;
  category: 'Sound System Hire' | 'Event Production Equipment' | 'Live Recording Rig';
  summary: string;
  includes: string[];
  idealFor: string;
  imageUrl: string;
}

export interface NewsPost {
  id: string;
  title: string;
  date: string;
  category: 'News' | 'Event' | 'Announcement';
  summary: string;
  content: string;
  imageUrl: string;
  tags?: string[];
}

export type PortfolioCategory =
  | 'music-production'
  | 'recording'
  | 'live-sound'
  | 'installations'
  | 'live-recording'
  | 'video-production'
  | 'event-management';

export interface GalleryItem {
  id: string;
  title: string;
  category: PortfolioCategory | string;
  imageUrl: string;
  description: string;
  clientOrVenue?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  division: string;
  comment: string;
  initials: string;
}
