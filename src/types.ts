export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  location?: string;
  cropsGrown?: string[];
  createdAt: string;
}

export interface Query {
  id?: string;
  userId: string;
  question: string;
  answer: string;
  category: 'crop' | 'pest' | 'fertilizer' | 'scheme';
  timestamp: string;
}

export interface CropDiagnosis {
  id?: string;
  userId: string;
  imageUrl: string;
  diagnosis: string;
  recommendations: string;
  timestamp: string;
}

export interface Product {
  id?: string;
  name: string;
  description: string;
  price: number;
  category: 'pesticide' | 'fertilizer' | 'tool';
  imageUrl: string;
}
