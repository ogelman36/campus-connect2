export interface Booking {
  id: string;
  providerId: string;
  providerName: string;
  service: string;
  date: string;
  time: string;
  duration: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  price: number;
  createdAt: string;
}

export interface RecentActivity {
  id: string;
  type: 'booking' | 'review' | 'message';
  title: string;
  description: string;
  timestamp: string;
  providerName?: string;
  service?: string;
}

// Get all bookings for a user
export const getUserBookings = (): Booking[] => {
  if (typeof window === 'undefined') return [];
  
  const bookings = localStorage.getItem('userBookings');
  return bookings ? JSON.parse(bookings) : [];
};

// Add a new booking
export const addBooking = (booking: Omit<Booking, 'id' | 'createdAt'>): void => {
  if (typeof window === 'undefined') return;
  
  const newBooking: Booking = {
    ...booking,
    id: `booking-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  
  const existingBookings = getUserBookings();
  const updatedBookings = [newBooking, ...existingBookings];
  
  localStorage.setItem('userBookings', JSON.stringify(updatedBookings));
  
  // Add to recent activity
  addRecentActivity({
    type: 'booking',
    title: `Booked ${booking.service}`,
    description: `Scheduled session with ${booking.providerName}`,
    providerName: booking.providerName,
    service: booking.service,
  });
};

// Get recent activity
export const getRecentActivity = (): RecentActivity[] => {
  if (typeof window === 'undefined') return [];
  
  const activity = localStorage.getItem('userRecentActivity');
  return activity ? JSON.parse(activity) : [];
};

// Add recent activity
export const addRecentActivity = (activity: Omit<RecentActivity, 'id' | 'timestamp'>): void => {
  if (typeof window === 'undefined') return;
  
  const newActivity: RecentActivity = {
    ...activity,
    id: `activity-${Date.now()}`,
    timestamp: new Date().toISOString(),
  };
  
  const existingActivity = getRecentActivity();
  const updatedActivity = [newActivity, ...existingActivity].slice(0, 10); // Keep only last 10
  
  localStorage.setItem('userRecentActivity', JSON.stringify(updatedActivity));
};

// Add a review activity
export const addReviewActivity = (providerName: string, service: string, rating: number): void => {
  addRecentActivity({
    type: 'review',
    title: `Left a ${rating}-star review`,
    description: `Reviewed ${service} with ${providerName}`,
    providerName,
    service,
  });
};

// Format timestamp for display
export const formatTimestamp = (timestamp: string): string => {
  const now = new Date();
  const activityTime = new Date(timestamp);
  const diffInMinutes = Math.floor((now.getTime() - activityTime.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  
  return activityTime.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};
