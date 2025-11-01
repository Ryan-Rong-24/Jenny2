// AR-style explore mode with compass and distance
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Place, Location } from '../types';
import { calculateDistance, formatDistance } from '../services/placesApi';

interface ExploreModeProps {
  visible: boolean;
  places: Place[];
  userLocation: Location | null;
  onPlaceSelect: (place: Place) => void;
  onClose: () => void;
}

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const ExploreMode: React.FC<ExploreModeProps> = ({
  visible,
  places,
  userLocation,
  onPlaceSelect,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.5)).current;
  const rotateAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(fadeAnim, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();

      // Rotate compass
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 4000,
          useNativeDriver: true,
        })
      ).start();
    }
  }, [visible]);

  if (!visible || places.length === 0) return null;

  const currentPlace = places[currentIndex];
  const distance = userLocation
    ? calculateDistance(userLocation, {
        latitude: currentPlace.geometry.location.lat,
        longitude: currentPlace.geometry.location.lng,
      })
    : 0;

  const nextPlace = () => {
    setCurrentIndex((currentIndex + 1) % places.length);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      {/* Close button */}
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <MaterialIcons name="close" size={28} color="#FFFFFF" />
      </TouchableOpacity>

      {/* Compass ring */}
      <Animated.View
        style={[
          styles.compassRing,
          {
            transform: [{ rotate }],
          },
        ]}
      >
        <View style={styles.compassNorth}>
          <Text style={styles.compassText}>N</Text>
        </View>
      </Animated.View>

      {/* Place info card */}
      <View style={styles.placeCard}>
        <Text style={styles.placeName} numberOfLines={2}>
          {currentPlace.name}
        </Text>
        
        <View style={styles.distanceContainer}>
          <MaterialIcons name="navigation" size={24} color="#6366F1" />
          <Text style={styles.distanceText}>{formatDistance(distance)}</Text>
          <Text style={styles.awayText}>away</Text>
        </View>

        {currentPlace.rating && (
          <View style={styles.ratingContainer}>
            <MaterialIcons name="star" size={20} color="#F59E0B" />
            <Text style={styles.ratingText}>{currentPlace.rating.toFixed(1)}</Text>
          </View>
        )}

        {/* Action buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => onPlaceSelect(currentPlace)}
          >
            <MaterialIcons name="info" size={24} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Details</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.nextButton]}
            onPress={nextPlace}
          >
            <MaterialIcons name="explore" size={24} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>
              Explore Next ({currentIndex + 1}/{places.length})
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* AR-style overlay indicators */}
      <View style={styles.overlayIndicators}>
        <View style={styles.indicator} />
        <View style={styles.indicator} />
        <View style={styles.indicator} />
        <View style={styles.indicator} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compassRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
  },
  compassNorth: {
    position: 'absolute',
    top: 10,
    backgroundColor: '#EF4444',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  compassText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  placeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    width: SCREEN_WIDTH - 40,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  placeName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 16,
  },
  distanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  distanceText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6366F1',
    marginLeft: 8,
  },
  awayText: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  ratingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 6,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#6366F1',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  nextButton: {
    backgroundColor: '#10B981',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  overlayIndicators: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  indicator: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: '#6366F1',
  },
});

