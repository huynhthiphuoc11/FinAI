import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle, Path } from 'react-native-svg';

function FacebookIcon({ size = 28 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="11" fill="#1877F2" />
      <Path
        d="M16.5 12.5h-3V20h-3v-7.5H8.5V10h2V8.5c0-2.5 1-3.5 3.5-3.5h2v2.5h-1.5c-1 0-1 .5-1 1V10h2.5l-.5 2.5z"
        fill="white"
      />
    </Svg>
  );
}

function GoogleIcon({ size = 28 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="11" fill="#F5F5F5" stroke="#DDD" strokeWidth="0.5" />
      <Path d="M21.35 12.18c0-.57-.05-1.12-.15-1.65H12v3.12h5.24a4.48 4.48 0 01-1.94 2.94v2.44h3.14c1.84-1.7 2.91-4.2 2.91-6.85z" fill="#4285F4" />
      <Path d="M12 22c2.62 0 4.82-.87 6.43-2.37l-3.14-2.44c-.87.58-1.98.93-3.29.93-2.53 0-4.67-1.71-5.43-4.01H3.34v2.52A9.996 9.996 0 0012 22z" fill="#34A853" />
      <Path d="M6.57 14.11A6.01 6.01 0 016.25 12c0-.73.13-1.44.32-2.11V7.37H3.34A9.996 9.996 0 002 12c0 1.61.39 3.14 1.07 4.49l3.5-2.38z" fill="#FBBC05" />
      <Path d="M12 5.88c1.43 0 2.71.49 3.72 1.46l2.78-2.78C16.82 2.99 14.62 2 12 2 8.09 2 4.71 4.24 3.34 7.37l3.23 2.52C7.33 7.59 9.47 5.88 12 5.88z" fill="#EA4335" />
    </Svg>
  );
}

const PIN_LENGTH = 6;

export default function SecurityPinScreen() {
  const router = useRouter();
  const [pin, setPin] = useState<string[]>(Array(PIN_LENGTH).fill(''));
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handlePinChange = (value: string, index: number) => {
    if (value.length > 1) {
      value = value[value.length - 1];
    }

    const newPin = [...pin];
    newPin[index] = value;
    setPin(newPin);

    // Auto-focus next input
    if (value && index < PIN_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scroll} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Security Pin</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.subtitle}>Enter Security Pin</Text>

        {/* Pin inputs */}
        <View style={styles.pinRow}>
          {pin.map((digit, index) => (
            <View key={index} style={styles.pinBox}>
              <TextInput
                ref={(ref) => { inputRefs.current[index] = ref; }}
                style={styles.pinInput}
                value={digit}
                onChangeText={(value) => handlePinChange(value, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
              />
            </View>
          ))}
        </View>

        {/* Accept */}
        <TouchableOpacity
          style={styles.acceptButton}
          activeOpacity={0.8}
          onPress={() => router.push('/new-password')}
        >
          <Text style={styles.acceptButtonText}>Accept</Text>
        </TouchableOpacity>

        {/* Send Again */}
        <TouchableOpacity style={styles.sendAgainButton} activeOpacity={0.8}>
          <Text style={styles.sendAgainButtonText}>Send Again</Text>
        </TouchableOpacity>

        {/* Spacer */}
        <View style={styles.spacer} />

        {/* Social */}
        <Text style={styles.orText}>or sign up with</Text>
        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <FacebookIcon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.socialBtn}>
            <GoogleIcon />
          </TouchableOpacity>
        </View>

        {/* Bottom link */}
        <View style={styles.bottomRow}>
          <Text style={styles.bottomText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/auth-signup')}>
            <Text style={styles.bottomLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A8D4F5',
  },
  scroll: {
    flexGrow: 1,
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
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 30,
    paddingTop: 36,
    paddingBottom: 40,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
    textAlign: 'center',
    marginBottom: 30,
  },
  pinRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 36,
  },
  pinBox: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: '#A8D4F5',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  pinInput: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1B3A4B',
    textAlign: 'center',
    width: '100%',
    height: '100%',
  },
  acceptButton: {
    backgroundColor: '#A8D4F5',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 14,
  },
  acceptButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  sendAgainButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#A8D4F5',
  },
  sendAgainButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  spacer: {
    height: 80,
  },
  orText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#8EAFC6',
    marginBottom: 14,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  socialBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F5F8FA',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  bottomText: {
    fontSize: 13,
    color: '#8EAFC6',
  },
  bottomLink: {
    fontSize: 13,
    color: '#5BA3E6',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
