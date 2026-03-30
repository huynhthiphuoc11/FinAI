import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle } from 'react-native-svg';

function SuccessIcon({ size = 140 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      <Circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
      <Circle cx="60" cy="60" r="38" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      <Circle cx="60" cy="60" r="8" fill="rgba(255,255,255,0.6)" />
      <Circle cx="50" cy="55" r="3" fill="rgba(255,255,255,0.7)" />
      <Circle cx="70" cy="55" r="3" fill="rgba(255,255,255,0.7)" />
    </Svg>
  );
}

export default function PinSuccessScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(tabs)/profile');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <SuccessIcon />
      <Text style={styles.subtitle}>Pin Has Been</Text>
      <Text style={styles.title}>Changed Successfully</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A8D4F5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  subtitle: {
    fontSize: 16,
    color: '#5A8FB4',
    textAlign: 'center',
    marginTop: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2563EB',
    textAlign: 'center',
    marginTop: 4,
  },
});
