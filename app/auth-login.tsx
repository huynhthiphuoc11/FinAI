import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path, Circle, G, Rect } from 'react-native-svg';

function EyeIcon({ size = 24, color = '#8EAFC6' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.5" />
      <Path d="M4 4l16 16" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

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

function FingerprintIcon({ size = 18, color = '#5BA3E6' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2a10 10 0 00-7 3M12 2a10 10 0 017 3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Path d="M5 5a10 10 0 000 14M19 5a10 10 0 010 14" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Path d="M12 6c-3.3 0-6 2.7-6 6s2.7 6 6 6 6-2.7 6-6" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      <Path d="M12 10a2 2 0 00-2 2c0 1.1.9 2 2 2s2-.9 2-2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

export default function AuthLoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Top blue header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Welcome</Text>
        </View>

        {/* Form card */}
        <View style={styles.card}>
          {/* Email */}
          <Text style={styles.label}>Username Or Email</Text>
          <TextInput
            style={styles.input}
            placeholder="example@example.com"
            placeholderTextColor="#A0BDD4"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/* Password */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="••••••••"
              placeholderTextColor="#A0BDD4"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
              <EyeIcon />
            </TouchableOpacity>
          </View>

          {/* Log In */}
          <TouchableOpacity style={styles.loginButton} activeOpacity={0.8} onPress={() => router.replace('/(tabs)')}>
            <Text style={styles.loginButtonText}>Log In</Text>
          </TouchableOpacity>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotBtn} onPress={() => router.push('/forgot-password')}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Sign Up */}
          <TouchableOpacity style={styles.signUpButton} activeOpacity={0.8} onPress={() => router.push('/auth-signup')}>
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Fingerprint */}
          <View style={styles.fingerprintRow}>
            <Text style={styles.fingerprintText}>Use </Text>
            <Text style={[styles.fingerprintText, styles.fingerprintHighlight]}>Fingerprint</Text>
            <Text style={styles.fingerprintText}> To Access</Text>
          </View>

          {/* Divider */}
          <Text style={styles.orText}>or sign up with</Text>

          {/* Social buttons */}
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
    </KeyboardAvoidingView>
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
    fontSize: 30,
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
    paddingTop: 30,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B3A4B',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#EDF4FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1B3A4B',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDF4FA',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1B3A4B',
  },
  eyeBtn: {
    padding: 4,
  },
  loginButton: {
    backgroundColor: '#A8D4F5',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 30,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  forgotBtn: {
    alignItems: 'center',
    marginTop: 12,
  },
  forgotText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1B3A4B',
  },
  signUpButton: {
    backgroundColor: '#A8D4F5',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 14,
  },
  signUpButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  fingerprintRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  fingerprintText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B3A4B',
  },
  fingerprintHighlight: {
    color: '#5BA3E6',
  },
  orText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#8EAFC6',
    marginTop: 20,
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
