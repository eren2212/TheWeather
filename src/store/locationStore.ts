import { create } from "zustand";

type LocationState = {
  latitude: number | null;
  longitude: number | null;
  loading: boolean;
  error: string | null;
  setLocation: (lat: number, lng: number) => void;
  setLoading: (value: boolean) => void;
  setError: (msg: string | null) => void;
};

export const useLocationStore = create<LocationState>((set) => ({
  latitude: null,
  longitude: null,
  loading: false,
  error: null,

  setLocation: (lat, lng) => set({ latitude: lat, longitude: lng }),

  setLoading: (value) => set({ loading: value }),

  setError: (msg) => set({ error: msg }),
}));
