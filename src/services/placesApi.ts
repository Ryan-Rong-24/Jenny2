// Google Places API service layer
import axios from 'axios';
import {
  Place,
  PlaceDetails,
  NearbySearchResponse,
  PlaceDetailsResponse,
  TextSearchResponse,
  Location,
  CategoryType,
} from '../types';
import { GOOGLE_MAPS_API_KEY, PLACES_API_BASE_URL } from '../utils/constants';

/**
 * Fetch nearby places based on location, radius, and category
 */
export const fetchNearbyPlaces = async (
  location: Location,
  radius: number = 2000,
  type?: string,
  keyword?: string,
  minRating?: number,
  openNow?: boolean
): Promise<Place[]> => {
  try {
    const params: Record<string, string | number | boolean> = {
      location: `${location.latitude},${location.longitude}`,
      radius,
      key: GOOGLE_MAPS_API_KEY,
    };

    if (type && type !== 'all') {
      params.type = type;
    }

    if (keyword) {
      params.keyword = keyword;
    }

    if (openNow) {
      params.opennow = true;
    }

    const response = await axios.get<NearbySearchResponse>(
      `${PLACES_API_BASE_URL}/nearbysearch/json`,
      { params }
    );

    if (response.data.status === 'OK') {
      let places = response.data.results;
      
      // Filter by minimum rating if specified
      if (minRating && minRating > 0) {
        places = places.filter(place => 
          place.rating && place.rating >= minRating
        );
      }

      return places;
    } else if (response.data.status === 'ZERO_RESULTS') {
      return [];
    } else {
      throw new Error(
        response.data.error_message || `API error: ${response.data.status}`
      );
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        `Failed to fetch nearby places: ${error.message}`
      );
    }
    throw error;
  }
};

/**
 * Search for places by text query
 */
export const searchPlaces = async (
  query: string,
  location: Location,
  radius: number = 2000
): Promise<Place[]> => {
  try {
    const params = {
      query,
      location: `${location.latitude},${location.longitude}`,
      radius,
      key: GOOGLE_MAPS_API_KEY,
    };

    const response = await axios.get<TextSearchResponse>(
      `${PLACES_API_BASE_URL}/textsearch/json`,
      { params }
    );

    if (response.data.status === 'OK') {
      return response.data.results;
    } else if (response.data.status === 'ZERO_RESULTS') {
      return [];
    } else {
      throw new Error(
        response.data.error_message || `API error: ${response.data.status}`
      );
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to search places: ${error.message}`);
    }
    throw error;
  }
};

/**
 * Fetch detailed information about a specific place
 */
export const fetchPlaceDetails = async (
  placeId: string
): Promise<PlaceDetails> => {
  try {
    const params = {
      place_id: placeId,
      fields: 'name,rating,formatted_phone_number,formatted_address,opening_hours,photos,reviews,website,geometry,user_ratings_total,price_level,types,vicinity,url',
      key: GOOGLE_MAPS_API_KEY,
    };

    const response = await axios.get<PlaceDetailsResponse>(
      `${PLACES_API_BASE_URL}/details/json`,
      { params }
    );

    if (response.data.status === 'OK') {
      return response.data.result;
    } else {
      throw new Error(
        response.data.error_message || `API error: ${response.data.status}`
      );
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch place details: ${error.message}`);
    }
    throw error;
  }
};

/**
 * Get photo URL from photo reference
 */
export const getPhotoUrl = (
  photoReference: string,
  maxWidth: number = 400
): string => {
  return `${PLACES_API_BASE_URL}/photo?maxwidth=${maxWidth}&photo_reference=${photoReference}&key=${GOOGLE_MAPS_API_KEY}`;
};

/**
 * Calculate distance between two locations (Haversine formula)
 */
export const calculateDistance = (
  from: Location,
  to: Location
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(to.latitude - from.latitude);
  const dLon = toRad(to.longitude - from.longitude);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from.latitude)) *
      Math.cos(toRad(to.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  
  return distance; // in kilometers
};

const toRad = (value: number): number => {
  return (value * Math.PI) / 180;
};

/**
 * Format distance for display
 */
export const formatDistance = (distanceKm: number): string => {
  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)}m`;
  }
  return `${distanceKm.toFixed(1)}km`;
};

