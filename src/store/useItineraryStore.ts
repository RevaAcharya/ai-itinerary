import { create } from 'zustand';

export interface Activity {
  time: string;
  location: string;
  description: string;
  costEstimate: string;
  placeId: string;
}

export interface DayItinerary {
  day: number;
  theme: string;
  activities: Activity[];
}

interface ItineraryState {
  destination: string;
  duration: string;
  isLoading: boolean;
  error: string | null;
  itinerary: DayItinerary[] | null;
  setDestination: (dest: string) => void;
  setDuration: (days: string) => void;
  generateItinerary: () => Promise<void>;
  reset: () => void;
}

export const useItineraryStore = create<ItineraryState>((set, get) => ({
  destination: '',
  duration: '3',
  isLoading: false,
  error: null,
  itinerary: null,

  setDestination: (destination) => set({ destination }),
  setDuration: (duration) => set({ duration }),

  generateItinerary: async () => {
    const { destination, duration } = get();
    if (!destination || !duration) {
      set({ error: 'Please provide both destination and duration.' });
      return;
    }

    set({ isLoading: true, error: null, itinerary: null });

    try {
      const response = await fetch('/api/itinerary', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ destination, duration: parseInt(duration, 10) }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate itinerary. Please try again.');
      }

      const data = await response.json();
      set({ itinerary: data.itinerary, isLoading: false });
    } catch (error: any) {
      set({ error: error.message || 'An unexpected error occurred.', isLoading: false });
    }
  },

  reset: () => set({ destination: '', duration: '3', isLoading: false, error: null, itinerary: null }),
}));
