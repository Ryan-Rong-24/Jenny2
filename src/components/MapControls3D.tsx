// 3D map controls for tilt, rotation, and camera angles
import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface MapControls3DProps {
  onToggle3D: () => void;
  onRotate: () => void;
  onTilt: () => void;
  is3DEnabled: boolean;
}

export const MapControls3D: React.FC<MapControls3DProps> = ({
  onToggle3D,
  onRotate,
  onTilt,
  is3DEnabled,
}) => {
  return (
    <View style={styles.container}>
      {/* Main 3D Toggle - Always visible */}
      <TouchableOpacity
        style={[styles.mainButton, is3DEnabled && styles.activeButton]}
        onPress={onToggle3D}
      >
        <MaterialIcons
          name="3d-rotation"
          size={28}
          color={is3DEnabled ? '#FFFFFF' : '#6366F1'}
        />
        <Text style={[styles.mainButtonText, is3DEnabled && styles.activeText]}>
          3D
        </Text>
      </TouchableOpacity>

      {/* Secondary Controls - Horizontal when 3D enabled */}
      {is3DEnabled && (
        <View style={styles.secondaryControls}>
          <TouchableOpacity style={styles.smallButton} onPress={onTilt}>
            <MaterialIcons name="swap-vert" size={20} color="#6366F1" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.smallButton} onPress={onRotate}>
            <MaterialIcons name="rotate-right" size={20} color="#6366F1" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 80,
    left: 16,
    alignItems: 'flex-start',
  },
  mainButton: {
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
    minWidth: 70,
  },
  activeButton: {
    backgroundColor: '#6366F1',
  },
  mainButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6366F1',
    marginTop: 4,
  },
  activeText: {
    color: '#FFFFFF',
  },
  secondaryControls: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  smallButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 4,
  },
});

