// Type definitions for the Urban Explorer app

export interface Location {
  latitude: number;
  longitude: number;
}

export interface Photo {
  photo_reference: string;
  height: number;
  width: number;
  html_attributions: string[];
}

export interface Geometry {
  location: {
    lat: number;
    lng: number;
  };
  viewport?: {
    northeast: {
      lat: number;
      lng: number;
    };
    southwest: {
      lat: number;
      lng: number;
    };
  };
}

export interface OpeningHours {
  open_now?: boolean;
  periods?: Array<{
    close?: {
      day: number;
      time: string;
    };
    open: {
      day: number;
      time: string;
    };
  }>;
  weekday_text?: string[];
}

export interface Review {
  author_name: string;
  author_url?: string;
  language: string;
  profile_photo_url?: string;
  rating: number;
  relative_time_description: string;
  text: string;
  time: number;
}

export interface Place {
  place_id: string;
  name: string;
  vicinity?: string;
  formatted_address?: string;
  geometry: Geometry;
  rating?: number;
  user_ratings_total?: number;
  types: string[];
  photos?: Photo[];
  opening_hours?: OpeningHours;
  price_level?: number;
  business_status?: string;
  icon?: string;
  icon_background_color?: string;
  icon_mask_base_uri?: string;
}

export interface PlaceDetails extends Place {
  formatted_phone_number?: string;
  international_phone_number?: string;
  website?: string;
  url?: string;
  reviews?: Review[];
  opening_hours?: OpeningHours;
}

export interface NearbySearchResponse {
  results: Place[];
  status: string;
  error_message?: string;
  next_page_token?: string;
}

export interface PlaceDetailsResponse {
  result: PlaceDetails;
  status: string;
  error_message?: string;
}

export interface TextSearchResponse {
  results: Place[];
  status: string;
  error_message?: string;
}

export type CategoryType =
  | 'all'
  | 'restaurant'
  | 'cafe'
  | 'bar'
  | 'museum'
  | 'park'
  | 'shopping_mall'
  | 'tourist_attraction'
  | 'night_club'
  | 'gym';

export interface Category {
  id: CategoryType;
  name: string;
  icon: string;
  color: string;
  type?: string;
}

export interface MapRegion {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export interface FilterOptions {
  category: CategoryType;
  radius: number;
  minRating: number;
  openNow: boolean;
}

