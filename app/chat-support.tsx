import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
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

function CameraIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2v11z" stroke="#6B7C8A" strokeWidth="2" />
      <Circle cx="12" cy="13" r="4" stroke="#6B7C8A" strokeWidth="2" />
    </Svg>
  );
}

function MicIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" stroke="#6B7C8A" strokeWidth="2" />
      <Path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" stroke="#6B7C8A" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

function SendIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

const messages = [
  { from: 'bot', text: 'Welcome, I am your virtual assistant.' },
  { from: 'bot', text: 'How can I help you today?' },
  { from: 'time', text: '14:00' },
  { from: 'user', text: 'Hello! I have a question. How can I record my expenses by date?' },
  { from: 'time', text: '14:01' },
  { from: 'bot', text: 'Response to your request:\nYou can register expenses in the top menu of the homepage.' },
  { from: 'bot', text: 'Enter the purchase information, including the date, etc.' },
  { from: 'time', text: '14:03' },
  { from: 'user', text: 'OK, thanks a lot.' },
  { from: 'time', text: '14:05' },
  { from: 'bot', text: 'It was a pleasure to accommodate your request. See you soon!' },
  { from: 'time', text: '14:06' },
  { from: 'ended', text: 'Chat Ended' },
];

export default function ChatSupportScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'Support Assistant' | 'Help Center'>('Support Assistant');
  const [inputText, setInputText] = useState('');

  return (
    <KeyboardAvoidingView style={[styles.container, { paddingTop: insets.top }]} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}><BackIcon /></TouchableOpacity>
        <Text style={styles.headerTitle}>Online Support</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}><BellIcon /></TouchableOpacity>
      </View>

      <View style={styles.card}>
        {/* Tabs */}
        <View style={styles.tabRow}>
          {(['Support Assistant', 'Help Center'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Messages */}
        <ScrollView style={styles.messageArea} showsVerticalScrollIndicator={false}>
          {messages.map((msg, i) => {
            if (msg.from === 'time') {
              return <Text key={i} style={styles.timeLabel}>{msg.text}</Text>;
            }
            if (msg.from === 'ended') {
              return (
                <View key={i} style={styles.endedRow}>
                  <Text style={styles.timeLabel}>14:06</Text>
                  <Text style={styles.endedLabel}>  |  Chat Ended</Text>
                </View>
              );
            }
            if (msg.from === 'user') {
              return (
                <View key={i} style={styles.userBubble}>
                  <Text style={styles.userText}>{msg.text}</Text>
                </View>
              );
            }
            return (
              <View key={i} style={styles.botBubble}>
                <Text style={styles.botText}>{msg.text}</Text>
              </View>
            );
          })}
          <View style={{ height: 10 }} />
        </ScrollView>

        {/* Input */}
        <View style={[styles.inputBar, { paddingBottom: Math.max(insets.bottom, 12) }]}>
          <TouchableOpacity style={styles.inputIcon}>
            <CameraIcon />
          </TouchableOpacity>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.textInput}
              placeholder="Write Here..."
              placeholderTextColor="#A0BDD4"
              value={inputText}
              onChangeText={setInputText}
            />
          </View>
          <TouchableOpacity style={styles.inputIcon}>
            <MicIcon />
          </TouchableOpacity>
          <TouchableOpacity style={styles.inputIcon}>
            <SendIcon />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#A8D4F5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14 },
  headerBtn: { padding: 6 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#1B3A4B' },
  card: { flex: 1, backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, paddingTop: 20 },
  // Tabs
  tabRow: { flexDirection: 'row', gap: 10, paddingHorizontal: 24, marginBottom: 16 },
  tab: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, backgroundColor: '#EDF4FA' },
  tabActive: { backgroundColor: '#A8D4F5' },
  tabText: { fontSize: 13, fontWeight: '600', color: '#6B7C8A' },
  tabTextActive: { color: '#1B3A4B', fontWeight: '800' },
  // Messages
  messageArea: { flex: 1, paddingHorizontal: 20 },
  botBubble: { alignSelf: 'flex-start', backgroundColor: '#EDF4FA', borderRadius: 16, borderTopLeftRadius: 4, paddingHorizontal: 16, paddingVertical: 10, marginBottom: 6, maxWidth: '80%' },
  botText: { fontSize: 13, color: '#1B3A4B', lineHeight: 18 },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#A8D4F5', borderRadius: 16, borderTopRightRadius: 4, paddingHorizontal: 16, paddingVertical: 10, marginBottom: 6, maxWidth: '80%' },
  userText: { fontSize: 13, color: '#1B3A4B', lineHeight: 18 },
  timeLabel: { fontSize: 11, color: '#A0BDD4', textAlign: 'left', marginVertical: 8 },
  endedRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  endedLabel: { fontSize: 11, color: '#A0BDD4' },
  // Input
  inputBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 10, gap: 8, backgroundColor: '#A8D4F5', borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  inputIcon: { padding: 6 },
  inputWrap: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 20, paddingHorizontal: 14 },
  textInput: { paddingVertical: 10, fontSize: 14, color: '#1B3A4B' },
});
