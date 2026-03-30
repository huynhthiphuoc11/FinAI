import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle, Path, G } from 'react-native-svg';

function FingerprintIcon({ size = 120 }) {
  return (
    <View style={[styles.fingerprintCircle, { width: size * 1.4, height: size * 1.4, borderRadius: size * 0.7 }]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        {/* Fingerprint lines */}
        <G fill="none" stroke="#5A8FB4" strokeWidth="2.5" strokeLinecap="round">
          {/* Outer arcs */}
          <Path d="M25,70 C20,55 22,35 35,22 C48,10 68,12 78,25" />
          <Path d="M30,75 C24,58 26,38 38,26 C50,14 65,16 74,28" />

          {/* Middle arcs */}
          <Path d="M35,72 C30,60 32,42 42,32 C52,22 64,24 70,34" />
          <Path d="M40,70 C36,60 38,46 46,38 C54,30 62,32 66,40" />

          {/* Inner arcs */}
          <Path d="M44,68 C42,60 43,50 48,44 C53,38 60,39 63,45" />
          <Path d="M48,65 C46,58 48,52 52,48 C56,44 60,46 61,50" />

          {/* Center spiral */}
          <Path d="M50,62 C49,57 50,53 53,51" />
        </G>
      </Svg>
    </View>
  );
}

export default function SecurityFingerprintScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Security Fingerprint</Text>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Fingerprint icon */}
        <FingerprintIcon size={120} />

        {/* Title */}
        <Text style={styles.title}>Use Fingerprint  To Access</Text>

        {/* Description */}
        <Text style={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing{'\n'}elit, sed do eiusmod tempor incididunt.
        </Text>

        {/* Use Touch Id button */}
        <TouchableOpacity
          style={styles.touchIdButton}
          activeOpacity={0.8}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.touchIdButtonText}>Use Touch Id</Text>
        </TouchableOpacity>

        {/* Pin code link */}
        <TouchableOpacity onPress={() => router.push('/security-pin')}>
          <Text style={styles.pinCodeText}>Or prefer use pin code?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A8D4F5',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    alignItems: 'center',
    backgroundColor: '#A8D4F5',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1B3A4B',
    fontStyle: 'italic',
  },
  content: {
    flex: 1,
    backgroundColor: '#A8D4F5',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 40,
  },
  fingerprintCircle: {
    backgroundColor: '#C3E2F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
    textAlign: 'center',
    marginBottom: 14,
  },
  description: {
    fontSize: 12,
    color: '#1B3A4B',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 40,
  },
  touchIdButton: {
    width: '100%',
    backgroundColor: '#D6EAF8',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 16,
  },
  touchIdButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  pinCodeText: {
    fontSize: 13,
    color: '#5A8FB4',
    fontStyle: 'italic',
  },
});
