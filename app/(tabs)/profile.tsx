import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect, Circle, G, Line } from 'react-native-svg';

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

function EditProfileIcon() {
  return (
    <View style={[styles.menuIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="8" r="4" stroke="#2563EB" strokeWidth="2" />
        <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

function SecurityIcon() {
  return (
    <View style={[styles.menuIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M12 2l8 4v6c0 5.25-3.4 10.2-8 12-4.6-1.8-8-6.75-8-12V6l8-4z" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
        <Path d="M9 12l2 2 4-4" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

function SettingIcon() {
  return (
    <View style={[styles.menuIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="3" stroke="#2563EB" strokeWidth="2" />
        <Path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" stroke="#2563EB" strokeWidth="2" />
      </Svg>
    </View>
  );
}

function HelpIcon() {
  return (
    <View style={[styles.menuIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="10" stroke="#2563EB" strokeWidth="2" />
        <Path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        <Circle cx="12" cy="17" r="0.5" fill="#2563EB" stroke="#2563EB" strokeWidth="1" />
      </Svg>
    </View>
  );
}

function LogoutIcon() {
  return (
    <View style={[styles.menuIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
        <Path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M16 17l5-5-5-5M21 12H9" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

const menuItems = [
  { label: 'Edit Profile', Icon: EditProfileIcon, route: '/edit-profile' },
  { label: 'Security', Icon: SecurityIcon, route: '/security-settings' },
  { label: 'Setting', Icon: SettingIcon, route: '/settings' },
  { label: 'Help', Icon: HelpIcon, route: '/help' },
  { label: 'Logout', Icon: LogoutIcon, route: null },
];

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [showLogout, setShowLogout] = useState(false);

  const handleMenuPress = (route: string | null, label: string) => {
    if (label === 'Logout') {
      setShowLogout(true);
    } else if (route) {
      router.push(route as any);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}>
          <BellIcon />
        </TouchableOpacity>
      </View>

      {/* Avatar */}
      <View style={styles.avatarSection}>
        <View style={styles.avatarBorder}>
          <View style={styles.avatar}>
            <Svg width={50} height={50} viewBox="0 0 24 24" fill="none">
              <Circle cx="12" cy="8" r="4" stroke="#6B7C8A" strokeWidth="1.5" fill="#D0D8E0" />
              <Path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="#D0D8E0" stroke="#6B7C8A" strokeWidth="1.5" />
            </Svg>
          </View>
        </View>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.userName}>John Smith</Text>
        <Text style={styles.userId}>ID: 25030024</Text>

        {/* Menu */}
        <View style={styles.menuList}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuRow}
              activeOpacity={0.7}
              onPress={() => handleMenuPress(item.route, item.label)}
            >
              <item.Icon />
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* End Session Modal */}
      <Modal visible={showLogout} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>End Session</Text>
            <Text style={styles.modalBody}>Are you sure you want to log out?</Text>

            <TouchableOpacity style={styles.modalConfirmBtn} activeOpacity={0.8} onPress={() => { setShowLogout(false); router.replace('/login'); }}>
              <Text style={styles.modalConfirmText}>Yes, End Session</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalCancelBtn} activeOpacity={0.8} onPress={() => setShowLogout(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A8D4F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerBtn: { padding: 6 },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  // Avatar
  avatarSection: {
    alignItems: 'center',
    marginBottom: -40,
    zIndex: 10,
  },
  avatarBorder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F0FE',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  // Card
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 50,
    paddingHorizontal: 30,
    paddingBottom: 30,
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B3A4B',
    textAlign: 'center',
  },
  userId: {
    fontSize: 13,
    color: '#6B7C8A',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 30,
  },
  // Menu
  menuList: {
    gap: 8,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 16,
  },
  menuIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B3A4B',
  },
  // Modal
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  modal: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 28,
    paddingVertical: 30,
    width: '100%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
    marginBottom: 10,
  },
  modalBody: {
    fontSize: 14,
    color: '#6B7C8A',
    textAlign: 'center',
    marginBottom: 24,
  },
  modalConfirmBtn: {
    backgroundColor: '#A8D4F5',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
  },
  modalConfirmText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  modalCancelBtn: {
    backgroundColor: '#EDF4FA',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    width: '100%',
  },
  modalCancelText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B3A4B',
  },
});
