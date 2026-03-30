import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Circle } from 'react-native-svg';

function SuccessIcon({ size = 120 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 120 120">
      {/* Outer ring */}
      <Circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="3"
      />
      {/* Inner ring */}
      <Circle
        cx="60"
        cy="60"
        r="38"
        fill="none"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="2"
      />
      {/* Center dot */}
      <Circle cx="60" cy="60" r="8" fill="rgba(255,255,255,0.6)" />
      {/* Eyes - sleepy/happy */}
      <Circle cx="50" cy="55" r="3" fill="rgba(255,255,255,0.7)" />
      <Circle cx="70" cy="55" r="3" fill="rgba(255,255,255,0.7)" />
    </Svg>
  );
}

export default function PasswordSuccessScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/auth-login');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <SuccessIcon size={140} />
      <Text style={styles.title}>Password Has Been{'\n'}Changed Successfully</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A8D4F5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#5A8FB4',
    textAlign: 'center',
    marginTop: 30,
    lineHeight: 28,
  },
});
