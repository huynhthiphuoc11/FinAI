import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, G } from 'react-native-svg';

function BackIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M5 12l7 7M5 12l7-7" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function BellIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9z" stroke="#1B3A4B" strokeWidth="2" />
      <Path d="M13.73 21a2 2 0 01-3.46 0" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

function FingerprintBigIcon({ size = 140 }) {
  return (
    <View style={[styles.fpCircle, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size * 0.6} height={size * 0.6} viewBox="0 0 100 100">
        <G fill="none" stroke="#5A8FB4" strokeWidth="2.5" strokeLinecap="round">
          <Path d="M25,70 C20,55 22,35 35,22 C48,10 68,12 78,25" />
          <Path d="M30,75 C24,58 26,38 38,26 C50,14 65,16 74,28" />
          <Path d="M35,72 C30,60 32,42 42,32 C52,22 64,24 70,34" />
          <Path d="M40,70 C36,60 38,46 46,38 C54,30 62,32 66,40" />
          <Path d="M44,68 C42,60 43,50 48,44 C53,38 60,39 63,45" />
          <Path d="M48,65 C46,58 48,52 52,48 C56,44 60,46 61,50" />
          <Path d="M50,62 C49,57 50,53 53,51" />
        </G>
      </Svg>
    </View>
  );
}

export default function FingerprintDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}><BackIcon /></TouchableOpacity>
        <Text style={styles.headerTitle}>Jhon Fingerprint</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}><BellIcon /></TouchableOpacity>
      </View>

      <View style={styles.content}>
        <FingerprintBigIcon />
        <Text style={styles.name}>Jhon Fingerprint</Text>

        <TouchableOpacity
          style={styles.deleteBtn}
          activeOpacity={0.8}
          onPress={() => router.push('/fingerprint-success')}
        >
          <Text style={styles.deleteBtnText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#A8D4F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  headerBtn: { padding: 6 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#1B3A4B' },
  content: { flex: 1, alignItems: 'center', paddingTop: 50 },
  fpCircle: { backgroundColor: '#C3E2F7', alignItems: 'center', justifyContent: 'center', marginBottom: 24 },
  name: { fontSize: 20, fontWeight: '700', color: '#1B3A4B', marginBottom: 30 },
  deleteBtn: { backgroundColor: '#A8D4F5', paddingVertical: 14, paddingHorizontal: 60, borderRadius: 25, borderWidth: 1.5, borderColor: '#5A8FB4' },
  deleteBtnText: { fontSize: 16, fontWeight: '700', color: '#1B3A4B' },
});
