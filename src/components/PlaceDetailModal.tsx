// Place detail modal with full information
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  Linking,
  ActivityIndicator,
  Dimensions,
  Animated,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Place, PlaceDetails, Location } from '../types';
import { fetchPlaceDetails, getPhotoUrl, calculateDistance, formatDistance } from '../services/placesApi';

interface PlaceDetailModalProps {
  visible: boolean;
  place: Place | null;
  onClose: () => void;
  userLocation?: Location;
}

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PHOTO_HEIGHT = 250;

export const PlaceDetailModal: React.FC<PlaceDetailModalProps> = ({
  visible,
  place,
  onClose,
  userLocation,
}) => {
  const [placeDetails, setPlaceDetails] = useState<PlaceDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const slideAnim = React.useRef(new Animated.Value(300)).current;

  useEffect(() => {
    if (visible && place) {
      loadPlaceDetails();
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 200,
        useNativeDriver: true,
      }).start();
      setPlaceDetails(null);
      setPhotoIndex(0);
    }
  }, [visible, place]);

  const loadPlaceDetails = async () => {
    if (!place) return;
    
    setLoading(true);
    try {
      const details = await fetchPlaceDetails(place.place_id);
      setPlaceDetails(details);
    } catch (error) {
      console.error('Error loading place details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenMaps = () => {
    if (!place) return;
    
    const lat = place.geometry.location.lat;
    const lng = place.geometry.location.lng;
    const label = encodeURIComponent(place.name);
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${place.place_id}`;
    
    Linking.openURL(url);
  };

  const handleCall = () => {
    if (placeDetails?.formatted_phone_number) {
      const phone = placeDetails.formatted_phone_number.replace(/\s/g, '');
      Linking.openURL(`tel:${phone}`);
    }
  };

  const handleWebsite = () => {
    if (placeDetails?.website) {
      Linking.openURL(placeDetails.website);
    }
  };

  if (!place) return null;

  const distance = userLocation
    ? calculateDistance(userLocation, {
        latitude: place.geometry.location.lat,
        longitude: place.geometry.location.lng,
      })
    : null;

  const photos = placeDetails?.photos || place.photos || [];

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <MaterialIcons name="close" size={28} color="#1F2937" />
        </TouchableOpacity>

        <ScrollView showsVerticalScrollIndicator={false}>
          {photos.length > 0 ? (
            <View>
              <ScrollView
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={(e) => {
                  const index = Math.round(
                    e.nativeEvent.contentOffset.x / SCREEN_WIDTH
                  );
                  setPhotoIndex(index);
                }}
                scrollEventThrottle={16}
              >
                {photos.slice(0, 5).map((photo, index) => (
                  <Image
                    key={index}
                    source={{ uri: getPhotoUrl(photo.photo_reference, 800) }}
                    style={styles.photo}
                  />
                ))}
              </ScrollView>
              {photos.length > 1 && (
                <View style={styles.photoIndicator}>
                  {photos.slice(0, 5).map((_, index) => (
                    <View
                      key={index}
                      style={[
                        styles.dot,
                        { opacity: index === photoIndex ? 1 : 0.4 },
                      ]}
                    />
                  ))}
                </View>
              )}
            </View>
          ) : (
            <View style={[styles.photo, styles.noPhoto]}>
              <MaterialIcons name="image" size={60} color="#D1D5DB" />
            </View>
          )}

          <Animated.View style={[styles.content, { transform: [{ translateY: slideAnim }] }]}>
            <Text style={styles.name}>{place.name}</Text>

            {place.rating && (
              <View style={styles.ratingRow}>
                <View style={styles.ratingContainer}>
                  <MaterialIcons name="star" size={20} color="#F59E0B" />
                  <Text style={styles.rating}>{place.rating.toFixed(1)}</Text>
                </View>
                {place.user_ratings_total && (
                  <Text style={styles.ratingsCount}>
                    {place.user_ratings_total} reviews
                  </Text>
                )}
              </View>
            )}

            {(placeDetails?.formatted_address || place.vicinity) && (
              <View style={styles.infoRow}>
                <MaterialIcons name="place" size={20} color="#6B7280" />
                <Text style={styles.infoText}>
                  {placeDetails?.formatted_address || place.vicinity}
                </Text>
              </View>
            )}

            {distance !== null && (
              <View style={styles.infoRow}>
                <MaterialIcons name="directions-walk" size={20} color="#6B7280" />
                <Text style={styles.infoText}>{formatDistance(distance)} away</Text>
              </View>
            )}

            {place.opening_hours && (
              <View style={styles.infoRow}>
                <MaterialIcons
                  name="schedule"
                  size={20}
                  color={place.opening_hours.open_now ? '#10B981' : '#EF4444'}
                />
                <Text
                  style={[
                    styles.infoText,
                    {
                      color: place.opening_hours.open_now ? '#10B981' : '#EF4444',
                      fontWeight: '600',
                    },
                  ]}
                >
                  {place.opening_hours.open_now ? 'Open now' : 'Closed'}
                </Text>
              </View>
            )}

            {loading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6366F1" />
              </View>
            )}

            {placeDetails?.opening_hours?.weekday_text && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Hours</Text>
                {placeDetails.opening_hours.weekday_text.map((day, index) => (
                  <Text key={index} style={styles.hourText}>
                    {day}
                  </Text>
                ))}
              </View>
            )}

            {placeDetails?.reviews && placeDetails.reviews.length > 0 && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Reviews</Text>
                {placeDetails.reviews.slice(0, 3).map((review, index) => (
                  <View key={index} style={styles.review}>
                    <View style={styles.reviewHeader}>
                      <Text style={styles.reviewAuthor}>{review.author_name}</Text>
                      <View style={styles.reviewRating}>
                        <MaterialIcons name="star" size={14} color="#F59E0B" />
                        <Text style={styles.reviewRatingText}>{review.rating}</Text>
                      </View>
                    </View>
                    <Text style={styles.reviewTime}>{review.relative_time_description}</Text>
                    <Text style={styles.reviewText} numberOfLines={3}>
                      {review.text}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.actions}>
              <TouchableOpacity style={styles.actionButton} onPress={handleOpenMaps}>
                <MaterialIcons name="directions" size={24} color="#6366F1" />
                <Text style={styles.actionButtonText}>Directions</Text>
              </TouchableOpacity>

              {placeDetails?.formatted_phone_number && (
                <TouchableOpacity style={styles.actionButton} onPress={handleCall}>
                  <MaterialIcons name="phone" size={24} color="#6366F1" />
                  <Text style={styles.actionButtonText}>Call</Text>
                </TouchableOpacity>
              )}

              {placeDetails?.website && (
                <TouchableOpacity style={styles.actionButton} onPress={handleWebsite}>
                  <MaterialIcons name="language" size={24} color="#6366F1" />
                  <Text style={styles.actionButtonText}>Website</Text>
                </TouchableOpacity>
              )}
            </View>
          </Animated.View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: 16,
    zIndex: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  photo: {
    width: SCREEN_WIDTH,
    height: PHOTO_HEIGHT,
  },
  noPhoto: {
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoIndicator: {
    position: 'absolute',
    bottom: 16,
    flexDirection: 'row',
    alignSelf: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginLeft: 6,
  },
  ratingsCount: {
    fontSize: 14,
    color: '#6B7280',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 8,
  },
  infoText: {
    flex: 1,
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
  },
  loadingContainer: {
    paddingVertical: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 12,
  },
  hourText: {
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 6,
  },
  review: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  reviewAuthor: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  reviewRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  reviewRatingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
  },
  reviewTime: {
    fontSize: 13,
    color: '#9CA3AF',
    marginBottom: 8,
  },
  reviewText: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  actionButton: {
    alignItems: 'center',
    padding: 12,
  },
  actionButtonText: {
    fontSize: 13,
    color: '#6366F1',
    fontWeight: '600',
    marginTop: 6,
  },
});

