import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Line } from 'react-native-svg';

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

function ChevronRight() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M9 18l6-6-6-6" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function FingerprintSmallIcon() {
  return (
    <View style={styles.menuIcon}>
      <Svg width={22} height={22} viewBox="0 0 100 100" fill="none" stroke="#5A8FB4" strokeWidth="3" strokeLinecap="round">
        <Path d="M25,70 C20,55 22,35 35,22 C48,10 68,12 78,25" />
        <Path d="M35,72 C30,60 32,42 42,32 C52,22 64,24 70,34" />
        <Path d="M44,68 C42,60 43,50 48,44 C53,38 60,39 63,45" />
      </Svg>
    </View>
  );
}

function PlusIcon() {
  return (
    <View style={[styles.menuIcon, { backgroundColor: '#2563EB' }]}>
      <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
        <Line x1="12" y1="5" x2="12" y2="19" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <Line x1="5" y1="12" x2="19" y2="12" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

export default function FingerprintListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}><BackIcon /></TouchableOpacity>
        <Text style={styles.headerTitle}>Fingerprint</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}><BellIcon /></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/fingerprint-detail')}>
          <FingerprintSmallIcon />
          <Text style={styles.menuLabel}>John Fingerprint</Text>
          <ChevronRight />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuRow} onPress={() => router.push('/add-fingerprint')}>
          <PlusIcon />
          <Text style={styles.menuLabel}>Add A Fingerprint</Text>
          <ChevronRight />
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
  card: { flex: 1, backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24, paddingTop: 24 },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 14 },
  menuIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#E8F2FF', alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '500', color: '#1B3A4B' },
});
