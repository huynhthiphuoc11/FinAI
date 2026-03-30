import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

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

function EyeIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" stroke="#8EAFC6" strokeWidth="1.5" strokeLinecap="round" />
      <Path d="M12 9a3 3 0 110 6 3 3 0 010-6z" stroke="#8EAFC6" strokeWidth="1.5" />
      <Path d="M4 4l16 16" stroke="#8EAFC6" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

export default function DeleteAccountScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [showModal, setShowModal] = useState(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}><BackIcon /></TouchableOpacity>
        <Text style={styles.headerTitle}>Delete Account</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}><BellIcon /></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.title}>Are You Sure You Want To Delete Your Account?</Text>

          <Text style={styles.body}>
            This action will permanently delete all of your data, and you will not be able to recover it. Please keep the following in mind before proceeding:
          </Text>

          <View style={styles.bulletList}>
            <Text style={styles.bullet}>•  All your expenses, income and associated transactions will be eliminated.</Text>
            <Text style={styles.bullet}>•  You will not be able to access your account or any related information.</Text>
            <Text style={styles.bullet}>•  This action cannot be undone.</Text>
          </View>

          <Text style={styles.passwordPrompt}>Please Enter Your Password To Confirm Deletion Of Your Account.</Text>

          <View style={styles.pinRow}>
            {Array.from({ length: 8 }).map((_, i) => (
              <View key={i} style={styles.pinDot} />
            ))}
            <TouchableOpacity style={styles.eyeBtn}>
              <EyeIcon />
            </TouchableOpacity>
          </View>

          <View style={{ height: 40 }} />

          <TouchableOpacity style={styles.deleteBtn} activeOpacity={0.8} onPress={() => setShowModal(true)}>
            <Text style={styles.deleteBtnText}>Yes, Delete Account</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} activeOpacity={0.8} onPress={() => router.back()}>
            <Text style={styles.cancelBtnText}>Cancel</Text>
          </TouchableOpacity>

          <View style={{ height: 30 }} />
        </ScrollView>
      </View>

      {/* Confirmation Modal */}
      <Modal visible={showModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>Delete Account</Text>
            <Text style={styles.modalSubtitle}>Are You Sure You Want To Log Out?</Text>
            <Text style={styles.modalBody}>
              By deleting your account, you agree that you understand the consequences of this action and that you agree to permanently delete your account and all associated data.
            </Text>

            <TouchableOpacity style={styles.modalDeleteBtn} activeOpacity={0.8} onPress={() => { setShowModal(false); router.replace('/login'); }}>
              <Text style={styles.modalDeleteBtnText}>Yes, Delete Account</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalCancelBtn} activeOpacity={0.8} onPress={() => setShowModal(false)}>
              <Text style={styles.modalCancelBtnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#A8D4F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  headerBtn: { padding: 6 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#1B3A4B' },
  card: { flex: 1, backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24, paddingTop: 28 },
  title: { fontSize: 18, fontWeight: '800', color: '#1B3A4B', textAlign: 'center', marginBottom: 20 },
  body: { fontSize: 13, color: '#6B7C8A', lineHeight: 20, marginBottom: 14 },
  bulletList: { marginBottom: 20 },
  bullet: { fontSize: 13, color: '#6B7C8A', lineHeight: 20, marginBottom: 6, paddingLeft: 4 },
  passwordPrompt: { fontSize: 14, fontWeight: '700', color: '#1B3A4B', textAlign: 'center', marginBottom: 16 },
  pinRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  pinDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#1B3A4B' },
  eyeBtn: { marginLeft: 10, padding: 4 },
  deleteBtn: { backgroundColor: '#A8D4F5', paddingVertical: 16, borderRadius: 25, alignItems: 'center', marginBottom: 12 },
  deleteBtnText: { fontSize: 16, fontWeight: '800', color: '#1B3A4B' },
  cancelBtn: { backgroundColor: '#EDF4FA', paddingVertical: 16, borderRadius: 25, alignItems: 'center' },
  cancelBtnText: { fontSize: 16, fontWeight: '800', color: '#1B3A4B' },
  // Modal
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 },
  modal: { backgroundColor: '#FFFFFF', borderRadius: 20, paddingHorizontal: 28, paddingVertical: 30, width: '100%', alignItems: 'center' },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#1B3A4B', marginBottom: 10 },
  modalSubtitle: { fontSize: 14, fontWeight: '600', color: '#1B3A4B', marginBottom: 12 },
  modalBody: { fontSize: 12, color: '#6B7C8A', textAlign: 'center', lineHeight: 18, marginBottom: 24 },
  modalDeleteBtn: { backgroundColor: '#A8D4F5', paddingVertical: 14, borderRadius: 25, alignItems: 'center', width: '100%', marginBottom: 10 },
  modalDeleteBtnText: { fontSize: 15, fontWeight: '800', color: '#1B3A4B' },
  modalCancelBtn: { backgroundColor: '#EDF4FA', paddingVertical: 14, borderRadius: 25, alignItems: 'center', width: '100%' },
  modalCancelBtnText: { fontSize: 15, fontWeight: '700', color: '#1B3A4B' },
});
