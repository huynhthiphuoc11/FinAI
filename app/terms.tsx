import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect } from 'react-native-svg';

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

function CheckboxIcon({ checked }: { checked: boolean }) {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="2" width="20" height="20" rx="4" stroke={checked ? '#2563EB' : '#94A3B8'} strokeWidth="2" fill={checked ? '#2563EB' : 'none'} />
      {checked && <Path d="M7 12l4 4 6-7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
    </Svg>
  );
}

export default function TermsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [accepted, setAccepted] = useState(false);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}><BackIcon /></TouchableOpacity>
        <Text style={styles.headerTitle}>Terms And Conditions</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}><BellIcon /></TouchableOpacity>
      </View>

      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.sectionTitle}>Est Fugiat Assumenda Aut Reprehenderit</Text>

          <Text style={styles.body}>
            Lorem ipsum dolor sit amet. Et odio officia aut voluptate internos est omnis vitae ut architecto sunt non tenetur fuga ut provident vero. Quo aspernatur facere et consectetur ipsum et facere corrupti est asperiores facere. Est fugiat assumenda aut reprehenderit voluptatem sed.
          </Text>

          <Text style={styles.body}>
            {'  '}1. Ea voluptates omnis aut sequi sequi.{'\n'}
            {'  '}2. Est dolore quae in aliquid ducimus et autem repellendus.{'\n'}
            {'  '}3. Aut ipsum Quis qui porro quasi aut minus placeat!{'\n'}
            {'  '}4. Sit consequatur neque ab vitae facere.
          </Text>

          <Text style={styles.body}>
            Aut quidem accusantium nam alias autem eum officiis placeat et omnis autem id officiis perspiciatis qui corrupti officia eum aliquam provident. Eum voluptas error et optio dolorum cum molestiae nobis et edit molestiae quo magnam impedit sed fugiat nihil non nihil vitae.
          </Text>

          <Text style={styles.body}>
            {'  '}• Aut fuga sequi eum voluptatibus provident.{'\n'}
            {'  '}• Eos consequuntur voluptas vel amet eaque aut dignissimos velit.
          </Text>

          <Text style={styles.body}>
            Vel exercitationem quam vel eligendi rerum At harum obcaecati et nostrum beatae? Ea accusantium dolores qui rerum aliquam est perferendis mollitia et ipsum ipsa qui enim autem At corporis sunt. Aut edit quisquam est reprehenderit itaque aut accusantium dolor qui neque repellat.
          </Text>

          <Text style={styles.body}>
            Read the terms and conditions in more detail at{'\n'}
            <Text style={styles.link}>www.finwiseapp.de</Text>
          </Text>

          <TouchableOpacity style={styles.checkRow} onPress={() => setAccepted(!accepted)}>
            <CheckboxIcon checked={accepted} />
            <Text style={styles.checkText}>I accept all the terms and conditions</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.acceptBtn, !accepted && styles.acceptBtnDisabled]}
            activeOpacity={0.8}
            onPress={() => accepted && router.back()}
            disabled={!accepted}
          >
            <Text style={styles.acceptBtnText}>Accept</Text>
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
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#1B3A4B', marginBottom: 14 },
  body: { fontSize: 12, color: '#6B7C8A', lineHeight: 18, marginBottom: 12, textAlign: 'justify' },
  link: { color: '#2563EB', fontWeight: '600', textDecorationLine: 'underline' },
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10, marginBottom: 20 },
  checkText: { fontSize: 13, color: '#1B3A4B', fontWeight: '500' },
  acceptBtn: { backgroundColor: '#A8D4F5', paddingVertical: 16, borderRadius: 25, alignItems: 'center' },
  acceptBtnDisabled: { opacity: 0.5 },
  acceptBtnText: { fontSize: 16, fontWeight: '800', color: '#1B3A4B' },
});
