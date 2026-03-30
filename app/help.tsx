import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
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

function ChevronDown() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path d="M6 9l6 6 6-6" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function ChevronRight() {
  return (
    <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
      <Path d="M9 18l6-6-6-6" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function HeadsetIcon() {
  return (
    <View style={styles.contactIcon}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M3 18v-6a9 9 0 0118 0v6" stroke="#2563EB" strokeWidth="2" />
        <Path d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v5zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v5z" stroke="#2563EB" strokeWidth="2" />
      </Svg>
    </View>
  );
}

function WebIcon() {
  return (
    <View style={styles.contactIcon}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="10" stroke="#2563EB" strokeWidth="2" />
        <Path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="#2563EB" strokeWidth="2" />
      </Svg>
    </View>
  );
}

function FacebookIcon() {
  return (
    <View style={styles.contactIcon}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

function WhatsappIcon() {
  return (
    <View style={styles.contactIcon}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

function InstagramIcon() {
  return (
    <View style={styles.contactIcon}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M17 2H7a5 5 0 00-5 5v10a5 5 0 005 5h10a5 5 0 005-5V7a5 5 0 00-5-5z" stroke="#2563EB" strokeWidth="2" />
        <Path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

const faqData = [
  'How to use FinWise?',
  'How much does it cost to use FinWise?',
  'How to contact support?',
  'How can I reset my password if I forget it?',
  'Are there any privacy or data security measures in place?',
  'Can I customize settings within the application?',
  'How can I delete my account?',
  'How do I access my expense history?',
  'Can I use the app offline?',
];

const contactItems = [
  { label: 'Customer Service', Icon: HeadsetIcon },
  { label: 'Website', Icon: WebIcon },
  { label: 'Facebook', Icon: FacebookIcon },
  { label: 'Whatssapp', Icon: WhatsappIcon },
  { label: 'Instagram', Icon: InstagramIcon },
];

const categories = ['General', 'Account', 'Services'];

export default function HelpScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'FAQ' | 'Contact Us'>('FAQ');
  const [activeCategory, setActiveCategory] = useState('General');
  const [search, setSearch] = useState('');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}><BackIcon /></TouchableOpacity>
        <Text style={styles.headerTitle}>Help & FAQS</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}><BellIcon /></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>How Can We Help You?</Text>

        {/* Tabs */}
        <View style={styles.tabRow}>
          {(['FAQ', 'Contact Us'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === 'FAQ' ? (
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Category pills */}
            <View style={styles.categoryRow}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.categoryPill, activeCategory === cat && styles.categoryPillActive]}
                  onPress={() => setActiveCategory(cat)}
                >
                  <Text style={[styles.categoryText, activeCategory === cat && styles.categoryTextActive]}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Search */}
            <View style={styles.searchBox}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor="#A0BDD4"
                value={search}
                onChangeText={setSearch}
              />
            </View>

            {/* FAQ list */}
            {faqData.map((q, i) => (
              <TouchableOpacity key={i} style={styles.faqRow}>
                <Text style={styles.faqText}>{q}</Text>
                <ChevronDown />
              </TouchableOpacity>
            ))}
            <View style={{ height: 30 }} />
          </ScrollView>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Category pills */}
            <View style={styles.categoryRow}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.categoryPill, activeCategory === cat && styles.categoryPillActive]}
                  onPress={() => setActiveCategory(cat)}
                >
                  <Text style={[styles.categoryText, activeCategory === cat && styles.categoryTextActive]}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Search */}
            <View style={styles.searchBox}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search"
                placeholderTextColor="#A0BDD4"
                value={search}
                onChangeText={setSearch}
              />
            </View>

            {/* Contact list */}
            {contactItems.map((item, i) => (
              <TouchableOpacity key={i} style={styles.contactRow}>
                <item.Icon />
                <Text style={styles.contactLabel}>{item.label}</Text>
                <ChevronRight />
              </TouchableOpacity>
            ))}
            <View style={{ height: 30 }} />
          </ScrollView>
        )}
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
  cardTitle: { fontSize: 16, fontWeight: '800', color: '#1B3A4B', textAlign: 'center', marginBottom: 16 },
  // Tabs
  tabRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  tab: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: '#EDF4FA', alignItems: 'center' },
  tabActive: { backgroundColor: '#A8D4F5' },
  tabText: { fontSize: 14, fontWeight: '600', color: '#6B7C8A' },
  tabTextActive: { color: '#1B3A4B', fontWeight: '800' },
  // Categories
  categoryRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  categoryPill: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#D0D8E0' },
  categoryPillActive: { backgroundColor: '#1B3A4B', borderColor: '#1B3A4B' },
  categoryText: { fontSize: 13, fontWeight: '600', color: '#6B7C8A' },
  categoryTextActive: { color: '#FFFFFF' },
  // Search
  searchBox: { backgroundColor: '#EDF4FA', borderRadius: 10, paddingHorizontal: 14, marginBottom: 14 },
  searchInput: { paddingVertical: 12, fontSize: 14, color: '#1B3A4B' },
  // FAQ
  faqRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#F5F8FA' },
  faqText: { flex: 1, fontSize: 13, color: '#1B3A4B', fontWeight: '500', marginRight: 10 },
  // Contact
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, gap: 14, borderBottomWidth: 1, borderBottomColor: '#F5F8FA' },
  contactIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E8F2FF', alignItems: 'center', justifyContent: 'center' },
  contactLabel: { flex: 1, fontSize: 15, fontWeight: '500', color: '#1B3A4B' },
});
