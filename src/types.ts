export interface User {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'staff' | 'admin';
  avatar?: string;
  joinedDate: string;
  status: 'active' | 'pending' | 'banned' | 'disputed';
}

export interface Job {
  id: string;
  title: string;
  location: string;
  distance?: string;
  payout: number;
  estimatedHours: number;
  type: 'premium' | 'standard' | 'urgent';
  postedTime: string;
  description: string;
  requirements: string[];
  mapUrl: string;
}

export interface Booking {
  id: string;
  serviceName: string;
  status: 'confirmed' | 'arriving' | 'in-progress' | 'completed' | 'cancelled';
  date: string;
  time: string;
  professional?: {
    name: string;
    rating: number;
    jobsDone: number;
    avatar: string;
  };
  totalPaid: number;
  bookingId: string;
}

export interface EarningStat {
  week: string;
  gross: number;
  net: number;
}
