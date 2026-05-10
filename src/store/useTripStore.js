import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useTripStore = create(
  persist(
    (set) => ({
      user: null,
      theme: 'indigo',
      darkMode: false,
      trips: [],
      currentTrip: null,
      setUser: (user) => set({ user }),
      setTheme: (theme) => set({ theme }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      addTrip: (trip) => set((state) => ({ trips: [...state.trips, trip] })),
      updateTrip: (id, updates) => set((state) => ({
        trips: state.trips.map(t => t.id === id ? { ...t, ...updates } : t),
        currentTrip: state.currentTrip?.id === id ? { ...state.currentTrip, ...updates } : state.currentTrip
      })),
      setCurrentTrip: (trip) => set({ currentTrip: trip })
    }),
    {
      name: 'traveloop-storage',
    }
  )
);
