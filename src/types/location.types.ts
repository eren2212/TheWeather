// TypeScript types for Location Management System

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface SavedLocation {
  id: string;
  provinceName: string;
  provinceId: number;
  districtName?: string;
  districtId?: number;
  coordinates: Coordinates;
  addedAt: number; // timestamp
}

// Türkiye API Types
export interface Province {
  id: number;
  name: string;
  coordinates: Coordinates;
}

export interface District {
  id: number;
  name: string;
  provinceId: number;
  province: string;
}

export interface TurkiyeApiResponse<T> {
  status: string;
  data: T;
}
