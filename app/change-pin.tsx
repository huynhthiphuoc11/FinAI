import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Circle } from 'react-native-svg';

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

function EyeIcon({ size = 24, color = '#8EAFC6' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.5" />
      <Path d="M4 4l16 16" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

function PinField({ label, value, onChangeText, showPin, onToggle }: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  showPin: boolean;
  onToggle: () => void;
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!showPin}
          keyboardType="number-pad"
          maxLength={4}
          placeholder="••••"
          placeholderTextColor="#A0BDD4"
        />
        <TouchableOpacity onPress={onToggle} style={styles.eyeBtn}>
          <EyeIcon />
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function ChangePinScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Change Pin</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}>
          <BellIcon />
        </TouchableOpacity>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <PinField
            label="Current Pin"
            value={currentPin}
            onChangeText={setCurrentPin}
            showPin={showCurrent}
            onToggle={() => setShowCurrent(!showCurrent)}
          />
          <PinField
            label="New Pin"
            value={newPin}
            onChangeText={setNewPin}
            showPin={showNew}
            onToggle={() => setShowNew(!showNew)}
          />
          <PinField
            label="Confirm Pin"
            value={confirmPin}
            onChangeText={setConfirmPin}
            showPin={showConfirm}
            onToggle={() => setShowConfirm(!showConfirm)}
          />

          <View style={styles.spacer} />

          <TouchableOpacity
            style={styles.changeBtn}
            activeOpacity={0.8}
            onPress={() => router.push('/pin-success')}
          >
            <Text style={styles.changeBtnText}>Change Pin</Text>
          </TouchableOpacity>

          <View style={{ height: 30 }} />
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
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
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  fieldWrap: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B3A4B',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF4FA',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 18,
    color: '#1B3A4B',
    letterSpacing: 6,
  },
  eyeBtn: {
    padding: 4,
  },
  spacer: {
    height: 120,
  },
  changeBtn: {
    backgroundColor: '#A8D4F5',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  changeBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1B3A4B',
  },
});
