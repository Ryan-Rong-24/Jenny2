// Configuration constants for the Urban Explorer app

// Google Maps API Key
// Replace this with your actual API key from Google Cloud Console
// Make sure to enable: Maps SDK (iOS/Android), Places API, Geocoding API
export const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || 'AIzaSyBOC00johxdE2LusTnAxeZXP0YZhcj3eIs';

// Map configuration
export const DEFAULT_REGION = {
  latitude: 37.78825,
  longitude: -122.4324,
  latitudeDelta: 0.0922,
  longitudeDelta: 0.0421,
};

export const DEFAULT_RADIUS = 2000; // meters
export const MAX_RADIUS = 5000;
export const MIN_RADIUS = 500;

// Categories with their display properties
export const CATEGORIES = [
  {
    id: 'all' as const,
    name: 'All',
    icon: 'apps',
    color: '#6366F1',
  },
  {
    id: 'restaurant' as const,
    name: 'Restaurants',
    icon: 'restaurant',
    color: '#EF4444',
    type: 'restaurant',
  },
  {
    id: 'cafe' as const,
    name: 'Cafes',
    icon: 'coffee',
    color: '#F59E0B',
    type: 'cafe',
  },
  {
    id: 'bar' as const,
    name: 'Bars',
    icon: 'local-bar',
    color: '#D97706',
    type: 'bar',
  },
  {
    id: 'museum' as const,
    name: 'Museums',
    icon: 'museum',
    color: '#10B981',
    type: 'museum',
  },
  {
    id: 'park' as const,
    name: 'Parks',
    icon: 'park',
    color: '#22C55E',
    type: 'park',
  },
  {
    id: 'shopping_mall' as const,
    name: 'Shopping',
    icon: 'shopping-bag',
    color: '#EC4899',
    type: 'shopping_mall',
  },
  {
    id: 'tourist_attraction' as const,
    name: 'Attractions',
    icon: 'place',
    color: '#F97316',
    type: 'tourist_attraction',
  },
  {
    id: 'night_club' as const,
    name: 'Nightlife',
    icon: 'nightlife',
    color: '#DC2626',
    type: 'night_club',
  },
  {
    id: 'gym' as const,
    name: 'Fitness',
    icon: 'fitness-center',
    color: '#06B6D4',
    type: 'gym',
  },
];

// API configuration
export const PLACES_API_BASE_URL = 'https://maps.googleapis.com/maps/api/place';

