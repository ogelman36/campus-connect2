import { create } from 'zustand';
import { SearchFilters } from '@/types';

interface AppState {
  // User state
  currentUser: {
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
  } | null;
  
  // Search state
  searchQuery: string;
  searchFilters: SearchFilters;
  searchResults: any[];
  
  // UI state
  isLoading: boolean;
  notifications: Array<{
    id: string;
    type: 'success' | 'error' | 'info';
    message: string;
    timestamp: Date;
  }>;
  
  // Actions
  setCurrentUser: (user: any) => void;
  clearCurrentUser: () => void;
  setSearchQuery: (query: string) => void;
  setSearchFilters: (filters: Partial<SearchFilters>) => void;
  setSearchResults: (results: any[]) => void;
  setLoading: (loading: boolean) => void;
  addNotification: (notification: Omit<AppState['notifications'][0], 'id' | 'timestamp'>) => void;
  removeNotification: (id: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Initial state
  currentUser: null,
  searchQuery: '',
  searchFilters: {},
  searchResults: [],
  isLoading: false,
  notifications: [],
  
  // Actions
  setCurrentUser: (user) => set({ currentUser: user }),
  clearCurrentUser: () => set({ currentUser: null }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setSearchFilters: (filters) => set((state) => ({
    searchFilters: { ...state.searchFilters, ...filters }
  })),
  
  setSearchResults: (results) => set({ searchResults: results }),
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  addNotification: (notification) => set((state) => ({
    notifications: [
      ...state.notifications,
      {
        ...notification,
        id: Date.now().toString(),
        timestamp: new Date(),
      }
    ]
  })),
  
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
}));
