// Core types for the CampusConnect app
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  university: string;
  major?: string;
  year?: number;
  rating: number;
  reviewCount: number;
  isProvider: boolean;
  createdAt: string;
}

export interface ServiceProvider extends User {
  isProvider: true;
  services: Service[];
  availability: Availability[];
  location: string;
  hourlyRate: number;
  description: string;
  tags: string[];
  featured: boolean;
  verified: boolean;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  duration: number; // in minutes
  tags: string[];
}

export interface Availability {
  day: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface Review {
  id: string;
  providerId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
  serviceId?: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface Booking {
  id: string;
  providerId: string;
  userId: string;
  serviceId: string;
  date: string;
  time: string;
  duration: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  serviceCount: number;
}

export interface SearchFilters {
  category?: string;
  priceRange?: [number, number];
  rating?: number;
  availability?: string;
  location?: string;
  tags?: string[];
}
