import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect, Line, Circle } from 'react-native-svg';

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

function ChevronDownIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M6 9l6 6 6-6" stroke="#A0BDD4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function CalendarSmallIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="18" rx="2" stroke="#1B3A4B" strokeWidth="2" />
      <Line x1="16" y1="2" x2="16" y2="6" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
      <Line x1="8" y1="2" x2="8" y2="6" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
      <Line x1="3" y1="10" x2="21" y2="10" stroke="#1B3A4B" strokeWidth="2" />
    </Svg>
  );
}

function RadioIcon({ selected }: { selected: boolean }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="12" r="9" stroke={selected ? '#2563EB' : '#A0BDD4'} strokeWidth="2" />
      {selected && <Circle cx="12" cy="12" r="5" fill="#2563EB" />}
    </Svg>
  );
}

type SearchResult = {
  id: string;
  name: string;
  time: string;
  amount: string;
};

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const [reportType, setReportType] = useState<'income' | 'expense'>('expense');
  const [hasSearched, setHasSearched] = useState(false);

  const results: SearchResult[] = [
    { id: '1', name: 'Dinner', time: '18:27 - April 30', amount: '-$26,00' },
  ];

  const handleSearch = () => {
    setHasSearched(true);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}>
          <BellIcon />
        </TouchableOpacity>
      </View>

      {/* Search Input */}
      <View style={styles.searchInputWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          placeholderTextColor="#A0BDD4"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Filter Card */}
      <View style={styles.filterCard}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Categories */}
          <Text style={styles.filterLabel}>Categories</Text>
          <TouchableOpacity style={styles.selectBox}>
            <Text style={styles.selectText}>Select the category</Text>
            <ChevronDownIcon />
          </TouchableOpacity>

          {/* Date */}
          <Text style={styles.filterLabel}>Date</Text>
          <TouchableOpacity style={styles.dateBox} onPress={() => router.push('/calendar')}>
            <Text style={styles.dateText}>30 /Apr/2023</Text>
            <CalendarSmallIcon />
          </TouchableOpacity>

          {/* Report */}
          <Text style={styles.filterLabel}>Report</Text>
          <View style={styles.radioRow}>
            <TouchableOpacity style={styles.radioOption} onPress={() => setReportType('income')}>
              <RadioIcon selected={reportType === 'income'} />
              <Text style={styles.radioText}>Income</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.radioOption} onPress={() => setReportType('expense')}>
              <RadioIcon selected={reportType === 'expense'} />
              <Text style={styles.radioText}>Expense</Text>
            </TouchableOpacity>
          </View>

          {/* Search Button */}
          <View style={styles.searchBtnWrap}>
            <TouchableOpacity style={styles.searchBtn} activeOpacity={0.8} onPress={handleSearch}>
              <Text style={styles.searchBtnText}>Search</Text>
            </TouchableOpacity>
          </View>

          {/* Results */}
          {hasSearched && (
            <View style={styles.resultsSection}>
              {results.map((item) => (
                <View key={item.id} style={styles.resultRow}>
                  <View style={styles.resultIcon}>
                    <View style={styles.resultDot} />
                  </View>
                  <View style={styles.resultInfo}>
                    <Text style={styles.resultName}>{item.name}</Text>
                    <Text style={styles.resultTime}>{item.time}</Text>
                  </View>
                  <Text style={styles.resultAmount}>{item.amount}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={{ height: 30 }} />
        </ScrollView>
      </View>
    </View>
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
  // Search input
  searchInputWrap: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#1B3A4B',
  },
  // Filter card
  filterCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  filterLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B3A4B',
    marginBottom: 10,
    marginTop: 16,
  },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EDF4FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  selectText: {
    fontSize: 14,
    color: '#A0BDD4',
  },
  dateBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EDF4FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  dateText: {
    fontSize: 14,
    color: '#1B3A4B',
    fontWeight: '500',
  },
  // Radio
  radioRow: {
    flexDirection: 'row',
    gap: 40,
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  radioText: {
    fontSize: 14,
    color: '#1B3A4B',
    fontWeight: '500',
  },
  // Search button
  searchBtnWrap: {
    alignItems: 'flex-end',
    marginTop: 24,
  },
  searchBtn: {
    backgroundColor: '#A8D4F5',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 22,
  },
  searchBtnText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  // Results
  resultsSection: {
    marginTop: 40,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  resultInfo: {
    flex: 1,
    marginLeft: 12,
  },
  resultName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B3A4B',
  },
  resultTime: {
    fontSize: 11,
    color: '#2563EB',
    marginTop: 2,
  },
  resultAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2563EB',
  },
});
