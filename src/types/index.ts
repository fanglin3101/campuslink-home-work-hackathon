export interface User {
  id: string;
  email: string;
  name: string;
  university: string;
  contactNumber: string;
  profileImage?: string;
  bio?: string;
  location?: string;
  major?: string;
  graduationYear?: number;
  isVerified: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

export interface Post {
  id: string;
  userId: string;
  user: User;
  title: string;
  description: string;
  category: string;
  price?: number | null;
  location: string;
  contactInfo: string;
  images: string[];
  createdAt: Date;
}

export interface Review {
  id: string;
  userId: string;
  user: User;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface HousingListing {
  id: string;
  userId: string;
  user: User;
  title: string;
  description: string;
  type: 'sublet' | 'roommate' | 'dorm';
  price: number;
  location: string;
  university: string;
  availableFrom: Date;
  availableTo?: Date;
  images: string[];
  amenities: string[];
  preferences: {
    lifestyle: 'quiet' | 'social' | 'mixed';
    smoking: boolean;
    pets: boolean;
  };
  reviews: Review[];
  isActive: boolean;
  createdAt: Date;
}

export interface JobListing {
  id: string;
  userId: string;
  user: User;
  title: string;
  company: string;
  description: string;
  type: 'part-time' | 'internship' | 'project';
  salary: number;
  location: string;
  requirements: string[];
  languageRequirement: 'korean' | 'english' | 'both' | 'none';
  workSchedule: string;
  reviews: Review[];
  isActive: boolean;
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  category: 'housing' | 'jobs' | 'study' | 'social' | 'support';
  university?: string;
  location?: string;
  members: User[];
  createdBy: string;
  createdAt: Date;
}

export interface Comment {
  id: string;
  userId: string;
  user: User;
  content: string;
  createdAt: Date;
}
