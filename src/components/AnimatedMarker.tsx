// Animated custom marker with pulse effect
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface AnimatedMarkerProps {
  color: string;
  isFavorite?: boolean;
  size?: number;
}

export const AnimatedMarkerView: React.FC<AnimatedMarkerProps> = ({
  color,
  isFavorite = false,
  size = 40,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Rotate animation for favorites
    if (isFavorite) {
      Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        })
      ).start();
    }
  }, [isFavorite]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      {/* Pulse ring */}
      <Animated.View
        style={[
          styles.pulseRing,
          {
            width: size * 1.5,
            height: size * 1.5,
            borderRadius: size * 0.75,
            borderColor: color,
            transform: [{ scale: pulseAnim }],
            opacity: pulseAnim.interpolate({
              inputRange: [1, 1.2],
              outputRange: [0.3, 0],
            }),
          },
        ]}
      />
      
      {/* Main marker */}
      <Animated.View
        style={[
          styles.marker,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: color,
            transform: isFavorite ? [{ rotate }] : [],
          },
        ]}
      >
        <MaterialIcons name="place" size={size * 0.7} color="#FFFFFF" />
        
        {isFavorite && (
          <View style={styles.favoriteBadge}>
            <MaterialIcons name="star" size={size * 0.4} color="#FFD700" />
          </View>
        )}
      </Animated.View>
      
      {/* Shadow */}
      <View
        style={[
          styles.shadow,
          {
            width: size * 0.6,
            height: size * 0.2,
            borderRadius: size * 0.3,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    borderWidth: 2,
  },
  marker: {
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  favoriteBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  shadow: {
    position: 'absolute',
    bottom: -10,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
});

