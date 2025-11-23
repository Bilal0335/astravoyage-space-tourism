export interface TravelPackage {
  id: string;
  name: string;
  price: string;
  duration: string;
  features: string[];
  recommended: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum SectionId {
  HOME = 'home',
  ABOUT = 'about',
  JOURNEY = 'journey',
  PACKAGES = 'packages',
  CONTACT = 'contact',
}