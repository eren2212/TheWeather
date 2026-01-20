import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SavedLocation } from "@/types/location.types";

interface LocationState {
  savedLocations: SavedLocation[];
  addLocation: (location: Omit<SavedLocation, "id" | "addedAt">) => void;
  removeLocation: (id: string) => void;
  getLocationById: (id: string) => SavedLocation | undefined;
  clearAllLocations: () => void;
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set, get) => ({
      savedLocations: [],

      addLocation: (location) => {
        const newLocation: SavedLocation = {
          ...location,
          id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          addedAt: Date.now(),
        };

        set((state) => ({
          savedLocations: [...state.savedLocations, newLocation],
        }));
      },

      removeLocation: (id) => {
        set((state) => ({
          savedLocations: state.savedLocations.filter((loc) => loc.id !== id),
        }));
      },

      getLocationById: (id) => {
        return get().savedLocations.find((loc) => loc.id === id);
      },

      clearAllLocations: () => {
        set({ savedLocations: [] });
      },
    }),
    {
      name: "location-storage",
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
