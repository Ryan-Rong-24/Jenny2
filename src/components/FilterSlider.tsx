// Filter slider component for radius and rating filters
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { MaterialIcons } from '@expo/vector-icons';

interface FilterSliderProps {
  label: string;
  icon: string;
  value: number;
  minimumValue: number;
  maximumValue: number;
  step: number;
  onValueChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

export const FilterSlider: React.FC<FilterSliderProps> = ({
  label,
  icon,
  value,
  minimumValue,
  maximumValue,
  step,
  onValueChange,
  formatValue,
}) => {
  const displayValue = formatValue ? formatValue(value) : value.toString();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.labelContainer}>
          <MaterialIcons name={icon as keyof typeof MaterialIcons.glyphMap} size={20} color="#6366F1" />
          <Text style={styles.label}>{label}</Text>
        </View>
        <Text style={styles.value}>{displayValue}</Text>
      </View>
      <Slider
        style={styles.slider}
        value={value}
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        step={step}
        onValueChange={onValueChange}
        minimumTrackTintColor="#6366F1"
        maximumTrackTintColor="#E5E7EB"
        thumbTintColor="#6366F1"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
  },
  value: {
    fontSize: 15,
    fontWeight: '700',
    color: '#6366F1',
  },
  slider: {
    width: '100%',
    height: 40,
  },
});

