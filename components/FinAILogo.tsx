import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Line, Polyline } from 'react-native-svg';

interface FinAILogoProps {
  size?: number;
  color?: string;
}

export default function FinAILogo({ size = 120, color = '#4A90D9' }: FinAILogoProps) {
  const iconSize = size * 0.7;
  const fontSize = size * 0.25;

  return (
    <View style={styles.container}>
      <Svg width={iconSize} height={iconSize} viewBox="0 0 100 100">
        {/* Bar chart bars */}
        <Rect x="15" y="65" width="12" height="25" rx="2" fill={color} opacity={0.7} />
        <Rect x="32" y="50" width="12" height="40" rx="2" fill={color} opacity={0.8} />
        <Rect x="49" y="35" width="12" height="55" rx="2" fill={color} opacity={0.9} />
        <Rect x="66" y="45" width="12" height="45" rx="2" fill={color} />

        {/* Trend line with arrow */}
        <Polyline
          points="20,60 38,48 55,30 72,20"
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Arrow head */}
        <Polyline
          points="65,18 73,19 72,27"
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
      <Text style={[styles.title, { fontSize, color }]}>FinAI</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontWeight: '700',
    marginTop: -5,
    letterSpacing: 1,
  },
});
