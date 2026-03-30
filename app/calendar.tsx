import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, Rect, Line, Circle, G, Text as SvgText } from 'react-native-svg';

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

function ChevronDownSmall() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
      <Path d="M6 9l6 6 6-6" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// Calendar grid
const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getApril2023Grid(): (number | null)[][] {
  // April 2023 starts on Saturday (index 5 in Mon-based week)
  const startDay = 5; // Saturday
  const totalDays = 30;
  const grid: (number | null)[][] = [];
  let day = 1;

  for (let week = 0; week < 6; week++) {
    const row: (number | null)[] = [];
    for (let d = 0; d < 7; d++) {
      if (week === 0 && d < startDay) {
        row.push(null);
      } else if (day > totalDays) {
        row.push(null);
      } else {
        row.push(day);
        day++;
      }
    }
    grid.push(row);
    if (day > totalDays) break;
  }
  return grid;
}

type Transaction = {
  id: string;
  name: string;
  time: string;
  category: string;
  amount: string;
  type: 'income' | 'expense';
};

const spendsData: Transaction[] = [
  { id: '1', name: 'Groceries', time: '17:00 - April 24', category: 'Pantry', amount: '-$100,00', type: 'expense' },
  { id: '2', name: 'Others', time: '17:00 - April 24', category: 'Payments', amount: '$120,00', type: 'income' },
];

// Pie Chart
const pieSlices = [
  { label: 'Others', percent: 79, color: '#2563EB' },
  { label: 'Groceries', percent: 11, color: '#5BA3E6' },
  { label: '', percent: 10, color: '#A8D4F5' },
];

function PieChart({ size = 180 }: { size?: number }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 10;

  let cumulativePercent = 0;

  function getArcPath(startPercent: number, endPercent: number) {
    const startAngle = (startPercent / 100) * 360 - 90;
    const endAngle = (endPercent / 100) * 360 - 90;
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const x1 = cx + r * Math.cos(startRad);
    const y1 = cy + r * Math.sin(startRad);
    const x2 = cx + r * Math.cos(endRad);
    const y2 = cy + r * Math.sin(endRad);
    const largeArc = endPercent - startPercent > 50 ? 1 : 0;
    return `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${largeArc} 1 ${x2},${y2} Z`;
  }

  function getLabelPos(startPercent: number, endPercent: number) {
    const midPercent = (startPercent + endPercent) / 2;
    const midAngle = ((midPercent / 100) * 360 - 90) * (Math.PI / 180);
    const labelR = r * 0.6;
    return {
      x: cx + labelR * Math.cos(midAngle),
      y: cy + labelR * Math.sin(midAngle),
    };
  }

  return (
    <View style={pieStyles.container}>
      <Svg width={size} height={size}>
        {pieSlices.map((slice, i) => {
          const start = cumulativePercent;
          cumulativePercent += slice.percent;
          const end = cumulativePercent;
          const path = getArcPath(start, end);
          const labelPos = getLabelPos(start, end);

          return (
            <G key={i}>
              <Path d={path} fill={slice.color} />
              <SvgText
                x={labelPos.x}
                y={labelPos.y + 4}
                fontSize="13"
                fontWeight="700"
                fill="white"
                textAnchor="middle"
              >
                {slice.percent}%
              </SvgText>
            </G>
          );
        })}
      </Svg>

      {/* Legend */}
      <View style={pieStyles.legend}>
        <View style={pieStyles.legendItem}>
          <View style={[pieStyles.legendDot, { backgroundColor: '#2563EB' }]} />
          <Text style={pieStyles.legendText}>Groceries</Text>
        </View>
        <View style={pieStyles.legendItem}>
          <View style={[pieStyles.legendDot, { backgroundColor: '#5BA3E6' }]} />
          <Text style={pieStyles.legendText}>Others</Text>
        </View>
      </View>
    </View>
  );
}

const pieStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  legend: {
    flexDirection: 'row',
    gap: 30,
    marginTop: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 13,
    color: '#1B3A4B',
    fontWeight: '600',
  },
});

export default function CalendarScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = useState<'spends' | 'categories'>('spends');
  const [selectedDay, setSelectedDay] = useState<number | null>(24);

  const calendarGrid = getApril2023Grid();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Calender</Text>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}>
          <BellIcon />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          {/* Month/Year selectors */}
          <View style={styles.monthYearRow}>
            <TouchableOpacity style={styles.monthSelector}>
              <Text style={styles.monthText}>April</Text>
              <ChevronDownSmall />
            </TouchableOpacity>
            <TouchableOpacity style={styles.yearSelector}>
              <Text style={styles.yearText}>2023</Text>
              <ChevronDownSmall />
            </TouchableOpacity>
          </View>

          {/* Day headers */}
          <View style={styles.dayHeaderRow}>
            {DAYS_OF_WEEK.map((day) => (
              <Text key={day} style={styles.dayHeaderText}>{day}</Text>
            ))}
          </View>

          {/* Calendar grid */}
          {calendarGrid.map((week, wi) => (
            <View key={wi} style={styles.weekRow}>
              {week.map((day, di) => (
                <TouchableOpacity
                  key={di}
                  style={[
                    styles.dayCell,
                    day === selectedDay && styles.dayCellSelected,
                  ]}
                  onPress={() => day && setSelectedDay(day)}
                  disabled={!day}
                >
                  <Text style={[
                    styles.dayText,
                    day === selectedDay && styles.dayTextSelected,
                    !day && styles.dayTextEmpty,
                  ]}>
                    {day ?? ''}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>

        {/* Spends / Categories Tabs */}
        <View style={styles.tabRow}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'spends' && styles.tabActive]}
            onPress={() => setSelectedTab('spends')}
          >
            <Text style={[styles.tabText, selectedTab === 'spends' && styles.tabTextActive]}>
              Spends
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'categories' && styles.tabActive]}
            onPress={() => setSelectedTab('categories')}
          >
            <Text style={[styles.tabText, selectedTab === 'categories' && styles.tabTextActive]}>
              Categories
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content based on tab */}
        {selectedTab === 'categories' ? (
          <PieChart size={200} />
        ) : (
          <View style={styles.txSection}>
            {spendsData.map((tx) => (
              <View key={tx.id} style={styles.txRow}>
                <View style={styles.txIconCircle} />
                <View style={styles.txInfo}>
                  <Text style={styles.txName}>{tx.name}</Text>
                  <Text style={styles.txTime}>{tx.time}</Text>
                </View>
                <View style={styles.txDivider} />
                <Text style={styles.txCategory}>{tx.category}</Text>
                <View style={styles.txDivider} />
                <Text style={[styles.txAmount, tx.type === 'expense' && styles.txAmountExp]}>
                  {tx.amount}
                </Text>
              </View>
            ))}
          </View>
        )}

        <View style={{ height: 30 }} />
      </ScrollView>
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
  // Calendar card
  calendarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginHorizontal: 20,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  monthYearRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  monthText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2563EB',
  },
  yearSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  yearText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2563EB',
  },
  // Day headers
  dayHeaderRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  dayHeaderText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#2563EB',
  },
  // Week rows
  weekRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  dayCell: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
  },
  dayCellSelected: {
    backgroundColor: '#2563EB',
    borderRadius: 8,
  },
  dayText: {
    fontSize: 14,
    color: '#1B3A4B',
    fontWeight: '500',
  },
  dayTextSelected: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  dayTextEmpty: {
    color: 'transparent',
  },
  // Tabs
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 22,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E7EE',
  },
  tabActive: {
    backgroundColor: '#A8D4F5',
    borderColor: '#A8D4F5',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6B7C8A',
  },
  tabTextActive: {
    color: '#1B3A4B',
  },
  // Transactions
  txSection: {
    paddingHorizontal: 20,
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
  },
  txIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#2563EB',
  },
  txInfo: {
    flex: 1,
    marginLeft: 12,
  },
  txName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B3A4B',
  },
  txTime: {
    fontSize: 11,
    color: '#2563EB',
    marginTop: 2,
  },
  txDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#E0E7EE',
    marginHorizontal: 10,
  },
  txCategory: {
    fontSize: 12,
    color: '#6B7C8A',
    fontWeight: '500',
    minWidth: 55,
    textAlign: 'center',
  },
  txAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B3A4B',
    minWidth: 65,
    textAlign: 'right',
  },
  txAmountExp: {
    color: '#2563EB',
  },
});
