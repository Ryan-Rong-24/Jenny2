// Place card component to display place information
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Animated,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Place, Location } from '../types';
import { getPhotoUrl, calculateDistance, formatDistance } from '../services/placesApi';

interface PlaceCardProps {
  place: Place;
  onPress: (place: Place) => void;
  userLocation?: Location;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({
  place,
  onPress,
  userLocation,
}) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const distance = userLocation
    ? calculateDistance(userLocation, {
        latitude: place.geometry.location.lat,
        longitude: place.geometry.location.lng,
      })
    : null;

  const photoUrl = place.photos?.[0]
    ? getPhotoUrl(place.photos[0].photo_reference, 300)
    : null;

  return (
    <TouchableOpacity
      onPress={() => onPress(place)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
    >
      <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
        {photoUrl ? (
          <Image source={{ uri: photoUrl }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.noImage]}>
            <MaterialIcons name="image" size={40} color="#D1D5DB" />
          </View>
        )}
        <View style={styles.content}>
          <Text style={styles.name} numberOfLines={1}>
            {place.name}
          </Text>
          <Text style={styles.address} numberOfLines={1}>
            {place.vicinity || place.formatted_address}
          </Text>
          <View style={styles.infoRow}>
            {place.rating && (
              <View style={styles.ratingContainer}>
                <MaterialIcons name="star" size={16} color="#F59E0B" />
                <Text style={styles.rating}>{place.rating.toFixed(1)}</Text>
                {place.user_ratings_total && (
                  <Text style={styles.ratingsCount}>
                    ({place.user_ratings_total})
                  </Text>
                )}
              </View>
            )}
            {distance !== null && (
              <View style={styles.distanceContainer}>
                <MaterialIcons name="place" size={14} color="#6B7280" />
                <Text style={styles.distance}>{formatDistance(distance)}</Text>
              </View>
            )}
          </View>
          {place.opening_hours && (
            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusDot,
                  {
                    backgroundColor: place.opening_hours.open_now
                      ? '#10B981'
                      : '#EF4444',
                  },
                ]}
              />
              <Text
                style={[
                  styles.statusText,
                  {
                    color: place.opening_hours.open_now ? '#10B981' : '#EF4444',
                  },
                ]}
              >
                {place.opening_hours.open_now ? 'Open now' : 'Closed'}
              </Text>
            </View>
          )}
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  noImage: {
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  address: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 4,
  },
  ratingsCount: {
    fontSize: 12,
    color: '#9CA3AF',
    marginLeft: 2,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distance: {
    fontSize: 13,
    color: '#6B7280',
    marginLeft: 2,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
});

