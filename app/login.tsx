import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import FinAILogo from '@/components/FinAILogo';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.logoSection}>
        <FinAILogo size={130} color="#6BAED6" />
        <Text style={styles.description}>
          Lorem ipsum dolor sit amet, consectetur{'\n'}adipiscing elit, sed do eiusmod.
        </Text>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity style={styles.loginButton} activeOpacity={0.8} onPress={() => router.push('/onboarding')}>
          <Text style={styles.loginButtonText}>Log In</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.signUpButton} activeOpacity={0.8} onPress={() => router.push('/onboarding')}>
          <Text style={styles.signUpButtonText}>Sign Up</Text>
        </TouchableOpacity>

        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 40,
    justifyContent: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  description: {
    marginTop: 16,
    fontSize: 13,
    color: '#8EAFC6',
    textAlign: 'center',
    lineHeight: 20,
    fontStyle: 'italic',
  },
  buttonSection: {
    alignItems: 'center',
    gap: 14,
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#A8D4F5',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#2C5F8A',
    fontSize: 16,
    fontWeight: '600',
  },
  signUpButton: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#A8D4F5',
  },
  signUpButtonText: {
    color: '#2C5F8A',
    fontSize: 16,
    fontWeight: '600',
  },
  forgotPassword: {
    marginTop: 4,
    fontSize: 13,
    color: '#2C5F8A',
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
});
