// Main map screen with all features
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Text,
  Alert,
  ActivityIndicator,
  Modal,
  Animated,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, Camera } from 'react-native-maps';
import * as Location from 'expo-location';
import { Gyroscope } from 'expo-sensors';
import { MaterialIcons } from '@expo/vector-icons';

import { Place, CategoryType, Location as LocationType, MapRegion } from '../types';
import { fetchNearbyPlaces, searchPlaces } from '../services/placesApi';
import { CategoryFilter } from '../components/CategoryFilter';
import { SearchBar } from '../components/SearchBar';
import { PlaceCard } from '../components/PlaceCard';
import { PlaceDetailModal } from '../components/PlaceDetailModal';
import { FilterSlider } from '../components/FilterSlider';
import { MapControls3D } from '../components/MapControls3D';
import { AnimatedMarkerView } from '../components/AnimatedMarker';
import { DEFAULT_REGION, DEFAULT_RADIUS, MAX_RADIUS, MIN_RADIUS, CATEGORIES } from '../utils/constants';

export const MapScreen: React.FC = () => {
  const [userLocation, setUserLocation] = useState<LocationType | null>(null);
  const [region, setRegion] = useState<MapRegion>(DEFAULT_REGION);
  const [places, setPlaces] = useState<Place[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  
  // Filter states
  const [radius, setRadius] = useState(DEFAULT_RADIUS);
  const [minRating, setMinRating] = useState(0);
  const [openNow, setOpenNow] = useState(false);

  // 3D and innovative features
  const [is3DEnabled, setIs3DEnabled] = useState(false);
  const [cameraHeading, setCameraHeading] = useState(0);
  const [cameraPitch, setCameraPitch] = useState(0);
  const [gyroEnabled, setGyroEnabled] = useState(false);
  const gyroSubscription = useRef<{ remove: () => void } | null>(null);

  const mapRef = useRef<MapView>(null);
  const listAnim = useRef(new Animated.Value(0)).current;
  const filterAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    requestLocationPermission();
    return () => {
      // Cleanup gyroscope on unmount
      if (gyroSubscription.current) {
        gyroSubscription.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (userLocation) {
      loadPlaces();
    }
  }, [userLocation, selectedCategory, radius, minRating, openNow]);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const location = await Location.getCurrentPositionAsync({});
        const userLoc: LocationType = {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        };
        setUserLocation(userLoc);
        setRegion({
          ...userLoc,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        });
        
        // Animate to user location
        mapRef.current?.animateToRegion({
          ...userLoc,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }, 1000);
      } else {
        Alert.alert(
          'Location Permission',
          'Location permission is required to show nearby places.'
        );
      }
    } catch (error) {
      console.error('Error requesting location:', error);
      Alert.alert('Error', 'Failed to get your location');
    }
  };

  const loadPlaces = async () => {
    if (!userLocation) return;

    setLoading(true);
    try {
      const categoryType = CATEGORIES.find(c => c.id === selectedCategory)?.type;
      const results = await fetchNearbyPlaces(
        userLocation,
        radius,
        categoryType,
        undefined,
        minRating > 0 ? minRating : undefined,
        openNow
      );
      setPlaces(results);
      
      // Animate list appearance
      Animated.spring(listAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    } catch (error) {
      console.error('Error loading places:', error);
      Alert.alert('Error', 'Failed to load places. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    if (!userLocation || !query.trim()) return;

    setSearchQuery(query);
    setLoading(true);
    try {
      const results = await searchPlaces(query, userLocation, radius);
      setPlaces(results);
    } catch (error) {
      console.error('Error searching places:', error);
      Alert.alert('Error', 'Failed to search places. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    loadPlaces();
  };

  const handleCategoryChange = (category: CategoryType) => {
    setSelectedCategory(category);
    setSearchQuery('');
  };

  const handlePlacePress = (place: Place) => {
    setSelectedPlace(place);
    
    // Animate map to place
    mapRef.current?.animateToRegion({
      latitude: place.geometry.location.lat,
      longitude: place.geometry.location.lng,
      latitudeDelta: 0.01,
      longitudeDelta: 0.01,
    }, 500);
  };

  const handleMarkerPress = (place: Place) => {
    setSelectedPlace(place);
    
    // Scroll to place in list
    const index = places.findIndex(p => p.place_id === place.place_id);
    if (index !== -1 && flatListRef.current) {
      flatListRef.current.scrollToIndex({ index, animated: true });
    }
  };

  const handleRecenterMap = () => {
    if (userLocation && mapRef.current) {
      mapRef.current.animateToRegion({
        ...userLocation,
        latitudeDelta: 0.0922,
        longitudeDelta: 0.0421,
      }, 1000);
    }
  };

  const toggleFilters = () => {
    const toValue = showFilters ? 0 : 1;
    Animated.spring(filterAnim, {
      toValue,
      useNativeDriver: true,
    }).start();
    setShowFilters(!showFilters);
  };

  const toggleFavorite = (placeId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(placeId)) {
        newFavorites.delete(placeId);
      } else {
        newFavorites.add(placeId);
      }
      return newFavorites;
    });
  };

  // Gyroscope Controls
  const toggleGyro = async () => {
    const newValue = !gyroEnabled;
    setGyroEnabled(newValue);

    if (newValue) {
      // Enable gyroscope
      Gyroscope.setUpdateInterval(100); // Update every 100ms
      
      let baseHeading = cameraHeading;
      let basePitch = cameraPitch;
      
      gyroSubscription.current = Gyroscope.addListener((gyroscopeData) => {
        const { y, x } = gyroscopeData;
        
        // Rotate around Z axis (spin phone) controls heading
        baseHeading += y * 10; // Sensitivity factor
        if (baseHeading > 360) baseHeading -= 360;
        if (baseHeading < 0) baseHeading += 360;
        
        // Tilt forward/backward controls pitch
        basePitch += x * 5;
        basePitch = Math.max(0, Math.min(60, basePitch)); // Clamp between 0-60
        
        setCameraHeading(baseHeading);
        setCameraPitch(basePitch);
        
        if (mapRef.current && userLocation) {
          mapRef.current.animateCamera({
            center: {
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
            },
            heading: baseHeading,
            pitch: basePitch,
            altitude: 1000,
            zoom: 15,
          }, { duration: 50 });
        }
      });
    } else {
      // Disable gyroscope
      if (gyroSubscription.current) {
        gyroSubscription.current.remove();
        gyroSubscription.current = null;
      }
    }
  };

  // 3D Map Controls
  const toggle3D = () => {
    const newValue = !is3DEnabled;
    setIs3DEnabled(newValue);
    
    if (newValue && mapRef.current && userLocation) {
      mapRef.current.animateCamera({
        center: {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
        },
        pitch: 60,
        heading: 0,
        altitude: 1000,
        zoom: 15,
      }, { duration: 1000 });
      setCameraPitch(60);
      setCameraHeading(0);
    } else if (mapRef.current && userLocation) {
      // Disable gyro when exiting 3D
      if (gyroEnabled) {
        toggleGyro();
      }
      mapRef.current.animateCamera({
        center: {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
        },
        pitch: 0,
        heading: 0,
        altitude: 5000,
        zoom: 13,
      }, { duration: 1000 });
      setCameraPitch(0);
      setCameraHeading(0);
    }
  };

  const rotateCameraCamera = () => {
    if (mapRef.current && userLocation) {
      const newHeading = (cameraHeading + 90) % 360;
      setCameraHeading(newHeading);
      mapRef.current.animateCamera({
        center: {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
        },
        heading: newHeading,
        pitch: cameraPitch,
        altitude: 1000,
        zoom: 15,
      }, { duration: 800 });
    }
  };

  const tiltCamera = () => {
    if (mapRef.current && userLocation) {
      const newPitch = cameraPitch === 60 ? 30 : 60;
      setCameraPitch(newPitch);
      mapRef.current.animateCamera({
        center: {
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
        },
        heading: cameraHeading,
        pitch: newPitch,
        altitude: 1000,
        zoom: 15,
      }, { duration: 600 });
    }
  };

  const flatListRef = useRef<FlatList>(null);

  const getMarkerColor = (place: Place): string => {
    const category = CATEGORIES.find(c => 
      place.types.includes(c.type || '')
    );
    return category?.color || '#6366F1';
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Compact Header with Search Integrated */}
      <View style={styles.compactHeader}>
        <Text style={styles.headerTitle}>Urban Explorer</Text>
        <TouchableOpacity onPress={toggleFilters} style={styles.filterButton}>
          <MaterialIcons 
            name="tune" 
            size={24} 
            color={showFilters ? '#6366F1' : '#6B7280'} 
          />
        </TouchableOpacity>
      </View>

      {/* Compact Search Bar */}
      <View style={styles.compactSearchWrapper}>
        <SearchBar
          onSearch={handleSearch}
          onClear={handleClearSearch}
          isLoading={loading}
        />
      </View>

      {/* Category Filter */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategoryChange}
      />

      {/* Filter Modal */}
      <Modal visible={showFilters} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={toggleFilters}
        >
          <Animated.View
            style={[
              styles.filterModal,
              {
                transform: [{
                  translateY: filterAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [300, 0],
                  }),
                }],
              },
            ]}
            onStartShouldSetResponder={() => true}
          >
            <View style={styles.filterModalHeader}>
              <Text style={styles.filterModalTitle}>Filters</Text>
              <TouchableOpacity onPress={toggleFilters}>
                <MaterialIcons name="close" size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>

            <FilterSlider
              label="Search Radius"
              icon="explore"
              value={radius}
              minimumValue={MIN_RADIUS}
              maximumValue={MAX_RADIUS}
              step={100}
              onValueChange={setRadius}
              formatValue={(val) => `${(val / 1000).toFixed(1)} km`}
            />

            <FilterSlider
              label="Minimum Rating"
              icon="star"
              value={minRating}
              minimumValue={0}
              maximumValue={5}
              step={0.5}
              onValueChange={setMinRating}
              formatValue={(val) => val > 0 ? `${val.toFixed(1)} ⭐` : 'Any'}
            />

            <TouchableOpacity
              style={[styles.openNowButton, openNow && styles.openNowButtonActive]}
              onPress={() => setOpenNow(!openNow)}
            >
              <MaterialIcons
                name={openNow ? 'check-box' : 'check-box-outline-blank'}
                size={24}
                color={openNow ? '#6366F1' : '#6B7280'}
              />
              <Text style={[styles.openNowText, openNow && styles.openNowTextActive]}>
                Open Now Only
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.applyButton} onPress={toggleFilters}>
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </Animated.View>
        </TouchableOpacity>
      </Modal>

      {/* Map */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          initialRegion={region}
          showsUserLocation
          showsMyLocationButton={false}
          pitchEnabled={is3DEnabled}
          rotateEnabled={is3DEnabled}
          showsBuildings={is3DEnabled}
          mapType={is3DEnabled ? 'hybrid' : 'standard'}
        >
          {places.map((place) => (
            <Marker
              key={place.place_id}
              coordinate={{
                latitude: place.geometry.location.lat,
                longitude: place.geometry.location.lng,
              }}
              onPress={() => handleMarkerPress(place)}
              anchor={{ x: 0.5, y: 0.5 }}
              tracksViewChanges={false}
            >
              <AnimatedMarkerView
                color={getMarkerColor(place)}
                isFavorite={favorites.has(place.place_id)}
                size={is3DEnabled ? 50 : 40}
              />
            </Marker>
          ))}
        </MapView>

        {/* 3D Controls */}
        <MapControls3D
          onToggle3D={toggle3D}
          onRotate={rotateCameraCamera}
          onTilt={tiltCamera}
          is3DEnabled={is3DEnabled}
        />

        {/* Gyro Control */}
        {is3DEnabled && (
          <TouchableOpacity
            style={[styles.gyroButton, gyroEnabled && styles.gyroButtonActive]}
            onPress={toggleGyro}
          >
            <MaterialIcons
              name="screen-rotation"
              size={24}
              color={gyroEnabled ? '#FFFFFF' : '#6366F1'}
            />
            <Text style={[styles.gyroButtonText, gyroEnabled && styles.gyroButtonTextActive]}>
              {gyroEnabled ? 'Gyro ON' : 'Gyro'}
            </Text>
          </TouchableOpacity>
        )}

        {/* Recenter Button */}
        <TouchableOpacity
          style={styles.recenterButton}
          onPress={handleRecenterMap}
        >
          <MaterialIcons name="my-location" size={24} color="#6366F1" />
        </TouchableOpacity>

        {/* Results Count */}
        <View style={styles.resultsCount}>
          <Text style={styles.resultsCountText}>
            {places.length} {places.length === 1 ? 'place' : 'places'} found
          </Text>
        </View>
      </View>

      {/* Places List */}
      <Animated.View
        style={[
          styles.listContainer,
          { opacity: listAnim },
        ]}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#6366F1" />
            <Text style={styles.loadingText}>Finding amazing places...</Text>
          </View>
        ) : places.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="place" size={48} color="#D1D5DB" />
            <Text style={styles.emptyText}>No places found</Text>
            <Text style={styles.emptySubtext}>
              Try adjusting your filters or category
            </Text>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            data={places}
            keyExtractor={(item) => item.place_id}
            renderItem={({ item }) => (
              <View>
                <PlaceCard
                  place={item}
                  onPress={handlePlacePress}
                  userLocation={userLocation || undefined}
                />
                <TouchableOpacity
                  style={styles.favoriteButton}
                  onPress={() => toggleFavorite(item.place_id)}
                >
                  <MaterialIcons
                    name={favorites.has(item.place_id) ? 'favorite' : 'favorite-border'}
                    size={24}
                    color={favorites.has(item.place_id) ? '#EF4444' : '#6B7280'}
                  />
                </TouchableOpacity>
              </View>
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.listContent}
          />
        )}
      </Animated.View>

      {/* Place Detail Modal */}
      <PlaceDetailModal
        visible={selectedPlace !== null}
        place={selectedPlace}
        onClose={() => setSelectedPlace(null)}
        userLocation={userLocation || undefined}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  compactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  filterButton: {
    padding: 8,
  },
  compactSearchWrapper: {
    backgroundColor: '#FFFFFF',
  },
  mapContainer: {
    flex: 1,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  customMarker: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  favoriteBadge: {
    position: 'absolute',
    top: -8,
    right: -8,
  },
  recenterButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  resultsCount: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  resultsCountText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6366F1',
  },
  listContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  listContent: {
    paddingVertical: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 6,
  },
  favoriteButton: {
    position: 'absolute',
    top: 18,
    right: 24,
    padding: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  filterModal: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '80%',
  },
  filterModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  filterModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  openNowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    marginBottom: 24,
  },
  openNowButtonActive: {
    backgroundColor: '#EEF2FF',
  },
  openNowText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#6B7280',
    marginLeft: 12,
  },
  openNowTextActive: {
    color: '#6366F1',
  },
  applyButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  gyroButton: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    flexDirection: 'row',
    gap: 8,
  },
  gyroButtonActive: {
    backgroundColor: '#10B981',
  },
  gyroButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#6366F1',
  },
  gyroButtonTextActive: {
    color: '#FFFFFF',
  },
});

