import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect, Line, G, Text as SvgText } from 'react-native-svg';

// Icons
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

function RevenueIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

function FoodIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Path d="M3 3v18h18" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="M7 3v4M11 3v8M15 3v2" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
      <Path d="M7 10a4 4 0 004 4h0" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

function SearchIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Circle cx="11" cy="11" r="7" stroke="#1B3A4B" strokeWidth="2" />
      <Path d="M21 21l-4.35-4.35" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

function CalendarIcon() {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="4" width="18" height="18" rx="2" stroke="#1B3A4B" strokeWidth="2" />
      <Line x1="16" y1="2" x2="16" y2="6" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
      <Line x1="8" y1="2" x2="8" y2="6" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
      <Line x1="3" y1="10" x2="21" y2="10" stroke="#1B3A4B" strokeWidth="2" />
    </Svg>
  );
}

// Savings ring
function SavingsChart({ size = 100 }: { size?: number }) {
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = 0.3;
  const dashOffset = circumference * (1 - progress);

  return (
    <View style={{ alignItems: 'center' }}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke="#E8F0FE" strokeWidth={strokeWidth} fill="none" />
        <Circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke="#2563EB" strokeWidth={strokeWidth} fill="none"
          strokeDasharray={`${circumference}`} strokeDashoffset={dashOffset}
          strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      {/* Center icon */}
      <View style={styles.chartCenter}>
        <Svg width={30} height={30} viewBox="0 0 24 24" fill="none">
          <Rect x="3" y="6" width="18" height="11" rx="2" stroke="#1B3A4B" strokeWidth="2" />
          <Circle cx="12" cy="11.5" r="2" stroke="#1B3A4B" strokeWidth="1.5" />
          <Path d="M7 21h10" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
          <Path d="M9 17v4M15 17v4" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
        </Svg>
      </View>
    </View>
  );
}

// Bar Chart
function BarChart() {
  const chartW = 280;
  const chartH = 140;
  const barW = 14;
  const weeks = [
    { label: '1st Week', values: [20, 10] },
    { label: '2nd Week', values: [80, 30] },
    { label: '3rd Week', values: [95, 45] },
    { label: '4th Week', values: [40, 60] },
  ];
  const maxVal = 15000;
  const yLabels = ['15k', '10k', '5k', '1k'];
  const yValues = [15000, 10000, 5000, 1000];
  const baseX = 35;
  const usableW = chartW - baseX - 10;
  const gap = usableW / weeks.length;

  return (
    <Svg width={chartW} height={chartH + 30}>
      {/* Y axis labels & grid lines */}
      {yLabels.map((label, i) => {
        const y = 10 + (i * (chartH - 20)) / (yLabels.length - 1);
        return (
          <G key={label}>
            <SvgText x={5} y={y + 4} fontSize="9" fill="#A0BDD4">{label}</SvgText>
            <Line x1={baseX} y1={y} x2={chartW - 10} y2={y} stroke="#E8F0FE" strokeWidth="1" strokeDasharray="4 2" />
          </G>
        );
      })}

      {/* Bars */}
      {weeks.map((week, i) => {
        const cx = baseX + gap * i + gap / 2;
        const h1 = (week.values[0] / 100) * (chartH - 30);
        const h2 = (week.values[1] / 100) * (chartH - 30);
        const bottomY = chartH - 10;

        return (
          <G key={week.label}>
            {/* Main bar */}
            <Rect
              x={cx - barW / 2 - 4}
              y={bottomY - h1}
              width={barW}
              height={h1}
              rx={3}
              fill="#2563EB"
            />
            {/* Secondary bar */}
            <Rect
              x={cx + 4}
              y={bottomY - h2}
              width={barW}
              height={h2}
              rx={3}
              fill="#A8D4F5"
            />
            {/* Week label */}
            <SvgText
              x={cx + 2}
              y={chartH + 14}
              fontSize="9"
              fill="#6B7C8A"
              textAnchor="middle"
            >
              {week.label}
            </SvgText>
          </G>
        );
      })}

      {/* X axis line */}
      <Line x1={baseX} y1={chartH - 10} x2={chartW - 10} y2={chartH - 10} stroke="#E8F0FE" strokeWidth="1" />
    </Svg>
  );
}

// Transaction icons
function SalaryTxIcon() {
  return (
    <View style={[styles.txIcon, { backgroundColor: '#2563EB' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Rect x="2" y="5" width="20" height="14" rx="2" stroke="white" strokeWidth="2" />
        <Line x1="2" y1="10" x2="22" y2="10" stroke="white" strokeWidth="2" />
      </Svg>
    </View>
  );
}

function GroceriesTxIcon() {
  return (
    <View style={[styles.txIcon, { backgroundColor: '#2563EB' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="white" strokeWidth="2" />
        <Line x1="3" y1="6" x2="21" y2="6" stroke="white" strokeWidth="2" />
        <Path d="M16 10a4 4 0 01-8 0" stroke="white" strokeWidth="2" />
      </Svg>
    </View>
  );
}

function RentTxIcon() {
  return (
    <View style={[styles.txIcon, { backgroundColor: '#2563EB' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="white" strokeWidth="2" />
        <Path d="M9 21V14h6v7" stroke="white" strokeWidth="2" />
      </Svg>
    </View>
  );
}

const transactions = [
  { id: '1', name: 'Salary', time: '18:27 - April 30', category: 'Monthly', amount: '$4,000,00', type: 'income', Icon: SalaryTxIcon },
  { id: '2', name: 'Groceries', time: '17:00 - April 24', category: 'Pantry', amount: '-$100,00', type: 'expense', Icon: GroceriesTxIcon },
  { id: '3', name: 'Rent', time: '8:30 - April 15', category: 'Rent', amount: '-$674,40', type: 'expense', Icon: RentTxIcon },
];

export default function QuicklyAnalysisScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
            <BackIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Quickly Analysis</Text>
          <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}>
            <BellIcon />
          </TouchableOpacity>
        </View>

        {/* Savings + Revenue */}
        <View style={styles.savingsSection}>
          <View style={styles.savingsRow}>
            <View style={styles.savingsChartWrap}>
              <SavingsChart size={100} />
              <Text style={styles.savingsLabel}>Savings{'\n'}On Goals</Text>
            </View>

            <View style={styles.revenueInfo}>
              <View style={styles.revenueItem}>
                <View style={styles.revenueIconRow}>
                  <RevenueIcon />
                  <Text style={styles.revenueLabel}> Revenue Last Week</Text>
                </View>
                <Text style={styles.revenueAmount}>$4,000.00</Text>
              </View>

              <View style={styles.revenueItem}>
                <View style={styles.revenueIconRow}>
                  <FoodIcon />
                  <Text style={styles.revenueLabel}> Food Last Week</Text>
                </View>
                <Text style={styles.revenueFoodAmount}>- $100.00</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Chart Card */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>April Expenses</Text>
            <View style={styles.chartActions}>
              <TouchableOpacity style={styles.chartActionBtn}>
                <SearchIcon />
              </TouchableOpacity>
              <TouchableOpacity style={styles.chartActionBtn}>
                <CalendarIcon />
              </TouchableOpacity>
            </View>
          </View>
          <BarChart />
        </View>

        {/* Transaction List */}
        <View style={styles.txSection}>
          {transactions.map((tx) => (
            <View key={tx.id} style={styles.txRow}>
              <tx.Icon />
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
  // Savings
  savingsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  savingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  savingsChartWrap: {
    alignItems: 'center',
  },
  savingsLabel: {
    fontSize: 11,
    color: '#1B3A4B',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 6,
  },
  chartCenter: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  revenueInfo: {
    flex: 1,
    marginLeft: 20,
    gap: 14,
  },
  revenueItem: {},
  revenueIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  revenueLabel: {
    fontSize: 12,
    color: '#3A6B8A',
    fontWeight: '600',
  },
  revenueAmount: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  revenueFoodAmount: {
    fontSize: 20,
    fontWeight: '800',
    color: '#2563EB',
  },
  // Chart
  chartCard: {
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
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  chartActions: {
    flexDirection: 'row',
    gap: 10,
  },
  chartActionBtn: {
    padding: 4,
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
  txIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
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
    minWidth: 50,
    textAlign: 'center',
  },
  txAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1B3A4B',
    minWidth: 70,
    textAlign: 'right',
  },
  txAmountExp: {
    color: '#2563EB',
  },
});
