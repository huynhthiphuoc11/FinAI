import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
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

function ChatAvatar({ color = '#2563EB' }: { color?: string }) {
  return (
    <View style={[styles.avatar, { backgroundColor: color + '20' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

const activeChats = [
  { name: 'Support Assistant', message: 'Hello! I\'m here to assist you', time: '2 Min Ago', color: '#2563EB' },
];

const endedChats = [
  { name: 'Help Center', message: 'Your account is ready to use..', date: 'Feb 08 -2024', color: '#E8453C' },
  { name: 'Support Assistant', message: 'Hello! I\'m here to assist you', date: 'Dic 24 -2023', color: '#2563EB' },
  { name: 'Support Assistant', message: 'Hello! I\'m here to assist you', date: 'Sep 10 -2023', color: '#2563EB' },
  { name: 'Help Center', message: 'Hi, how are you today?', date: 'June 12 -2023', color: '#E8453C' },
];

export default function OnlineSupportScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}><BackIcon /></TouchableOpacity>
        <Text style={styles.headerTitle}>Online Support</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}><BellIcon /></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Active Chats */}
          <Text style={styles.sectionTitle}>Active Chats</Text>
          {activeChats.map((chat, i) => (
            <TouchableOpacity key={i} style={styles.chatRow} onPress={() => router.push('/chat-support')}>
              <ChatAvatar color={chat.color} />
              <View style={styles.chatInfo}>
                <Text style={styles.chatName}>{chat.name}</Text>
                <Text style={styles.chatMessage}>{chat.message}</Text>
              </View>
              <Text style={styles.chatTime}>{chat.time}</Text>
            </TouchableOpacity>
          ))}

          {/* Ended Chats */}
          <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Ended Chats</Text>
          {endedChats.map((chat, i) => (
            <TouchableOpacity key={i} style={styles.chatRow} onPress={() => router.push('/chat-support')}>
              <ChatAvatar color={chat.color} />
              <View style={styles.chatInfo}>
                <Text style={styles.chatName}>{chat.name}</Text>
                <Text style={styles.chatMessage}>{chat.message}</Text>
              </View>
              <Text style={styles.chatDate}>{chat.date}</Text>
            </TouchableOpacity>
          ))}

          <View style={{ height: 20 }} />

          <TouchableOpacity style={styles.startBtn} activeOpacity={0.8} onPress={() => router.push('/chat-support')}>
            <Text style={styles.startBtnText}>Start Another Chat</Text>
          </TouchableOpacity>

          <View style={{ height: 30 }} />
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#A8D4F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  headerBtn: { padding: 6 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#1B3A4B' },
  card: { flex: 1, backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingHorizontal: 24, paddingTop: 24 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#1B3A4B', marginBottom: 12 },
  chatRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, gap: 12, borderBottomWidth: 1, borderBottomColor: '#F5F8FA' },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  chatInfo: { flex: 1 },
  chatName: { fontSize: 14, fontWeight: '700', color: '#1B3A4B', marginBottom: 2 },
  chatMessage: { fontSize: 12, color: '#6B7C8A' },
  chatTime: { fontSize: 11, color: '#6B7C8A' },
  chatDate: { fontSize: 11, color: '#6B7C8A' },
  startBtn: { backgroundColor: '#1B3A4B', paddingVertical: 16, borderRadius: 25, alignItems: 'center' },
  startBtnText: { fontSize: 16, fontWeight: '800', color: '#FFFFFF' },
});
