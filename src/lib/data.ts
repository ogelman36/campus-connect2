import { ServiceProvider, User, Review, Message, Booking, Category } from "@/types";

// Import mock data
import usersData from "@/data/users.json";
import providersData from "@/data/providers.json";
import reviewsData from "@/data/reviews.json";
import messagesData from "@/data/messages.json";
import bookingsData from "@/data/bookings.json";
import categoriesData from "@/data/categories.json";

export const users: User[] = usersData.users;
export const providers: ServiceProvider[] = providersData.providers;
export const reviews: Review[] = reviewsData.reviews;
export const messages: Message[] = messagesData.messages;
export const bookings: Booking[] = bookingsData.bookings;
export const categories: Category[] = categoriesData.categories;

// Helper functions
export function getProviderById(id: string): ServiceProvider | undefined {
  return providers.find(provider => provider.id === id);
}

export function getProvidersByCategory(category: string): ServiceProvider[] {
  return providers.filter(provider => 
    provider.services.some(service => 
      service.category.toLowerCase() === category.toLowerCase()
    )
  );
}

export function getFeaturedProviders(): ServiceProvider[] {
  return providers.filter(provider => provider.featured);
}

export function getReviewsByProviderId(providerId: string): Review[] {
  const providerReviews = reviews.filter(review => review.providerId === providerId);
  
  // Add reviewer names to reviews
  return providerReviews.map(review => {
    const reviewer = users.find(user => user.id === review.userId);
    return {
      ...review,
      reviewerName: reviewer?.name || "Anonymous",
      date: new Date(review.createdAt).toLocaleDateString()
    };
  });
}

export function getMessagesByUserId(userId: string): Message[] {
  return messages.filter(message => 
    message.senderId === userId || message.receiverId === userId
  );
}

export function getBookingsByUserId(userId: string): Booking[] {
  return bookings.filter(booking => 
    booking.userId === userId || booking.providerId === userId
  );
}

export function searchProviders(query: string): ServiceProvider[] {
  const lowercaseQuery = query.toLowerCase();
  
  // Handle common search terms and synonyms
  const searchTerms = [lowercaseQuery];
  
  // Add synonyms for common services
  if (lowercaseQuery.includes('haircut') || lowercaseQuery.includes('hair cut') || lowercaseQuery.includes('hair style')) {
    searchTerms.push('haircuts', 'hair styling', 'haircut & style');
  }
  if (lowercaseQuery.includes('tutor') || lowercaseQuery.includes('teach') || lowercaseQuery.includes('help')) {
    searchTerms.push('tutoring', 'teaching', 'academic help');
  }
  if (lowercaseQuery.includes('move') || lowercaseQuery.includes('moving')) {
    searchTerms.push('moving services', 'relocation');
  }
  if (lowercaseQuery.includes('clean') || lowercaseQuery.includes('cleaning')) {
    searchTerms.push('cleaning services', 'house cleaning');
  }
  if (lowercaseQuery.includes('math') || lowercaseQuery.includes('mathematics')) {
    searchTerms.push('mathematics', 'calculus', 'algebra');
  }
  if (lowercaseQuery.includes('program') || lowercaseQuery.includes('code') || lowercaseQuery.includes('coding')) {
    searchTerms.push('programming', 'computer science', 'coding');
  }
  
  return providers.filter(provider => {
    // Check provider name
    if (provider.name.toLowerCase().includes(lowercaseQuery)) return true;
    
    // Check major
    if (provider.major?.toLowerCase().includes(lowercaseQuery)) return true;
    
    // Check tags
    if (provider.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))) return true;
    
    // Check services
    if (provider.services.some(service => {
      const serviceName = service.name.toLowerCase();
      const serviceCategory = service.category.toLowerCase();
      const serviceTags = service.tags.map(tag => tag.toLowerCase());
      
      return searchTerms.some(term => 
        serviceName.includes(term) || 
        serviceCategory.includes(term) ||
        serviceTags.some(tag => tag.includes(term))
      );
    })) return true;
    
    return false;
  });
}
