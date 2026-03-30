import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle, Rect } from 'react-native-svg';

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

function NotifSettingsIcon() {
  return (
    <View style={styles.menuIcon}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9z" stroke="#2563EB" strokeWidth="2" />
        <Path d="M13.73 21a2 2 0 01-3.46 0" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

function PasswordSettingsIcon() {
  return (
    <View style={styles.menuIcon}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="3" stroke="#2563EB" strokeWidth="2" />
        <Circle cx="12" cy="12" r="9" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 3" />
      </Svg>
    </View>
  );
}

function DeleteAccountIcon() {
  return (
    <View style={styles.menuIcon}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="8" r="4" stroke="#2563EB" strokeWidth="2" />
        <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

const menuItems = [
  { label: 'Notification Settings', Icon: NotifSettingsIcon, route: '/notification-settings' },
  { label: 'Password Settings', Icon: PasswordSettingsIcon, route: '/password-settings' },
  { label: 'Delete Account', Icon: DeleteAccountIcon, route: '/delete-account' },
];

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}><BackIcon /></TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}><BellIcon /></TouchableOpacity>
      </View>

      <View style={styles.card}>
        {menuItems.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.menuRow}
            activeOpacity={0.7}
            onPress={() => item.route && router.push(item.route as any)}
          >
            <item.Icon />
            <Text style={styles.menuLabel}>{item.label}</Text>
            <ChevronRight />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#A8D4F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  headerBtn: { padding: 6 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#1B3A4B' },
  card: { flex: 1, backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24, paddingTop: 28 },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 14 },
  menuIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E8F2FF', alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: '500', color: '#1B3A4B' },
});
