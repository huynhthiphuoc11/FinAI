import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="auth-login" />
        <Stack.Screen name="auth-signup" />
        <Stack.Screen name="forgot-password" />
        <Stack.Screen name="security-pin" />
        <Stack.Screen name="new-password" />
        <Stack.Screen name="password-success" />
        <Stack.Screen name="security-fingerprint" />
        <Stack.Screen name="notification" />
        <Stack.Screen name="account-balance" />
        <Stack.Screen name="quickly-analysis" />
        <Stack.Screen name="search" />
        <Stack.Screen name="calendar" />
        <Stack.Screen name="edit-profile" />
        <Stack.Screen name="security-settings" />
        <Stack.Screen name="change-pin" />
        <Stack.Screen name="pin-success" />
        <Stack.Screen name="fingerprint-list" />
        <Stack.Screen name="fingerprint-detail" />
        <Stack.Screen name="fingerprint-success" />
        <Stack.Screen name="add-fingerprint" />
        <Stack.Screen name="terms" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="notification-settings" />
        <Stack.Screen name="password-settings" />
        <Stack.Screen name="delete-account" />
        <Stack.Screen name="help" />
        <Stack.Screen name="online-support" />
        <Stack.Screen name="chat-support" />
        <Stack.Screen name="(tabs)" />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
