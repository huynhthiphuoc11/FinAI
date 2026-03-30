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
import Svg, { Path, Rect, Line, G, Circle, Text as SvgText } from 'react-native-svg';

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

function CheckIcon({ size = 14 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="2" width="20" height="20" rx="4" fill="#2563EB" />
      <Path d="M7 12l4 4 6-7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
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

function IncomeIcon() {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="6" width="18" height="12" rx="2" stroke="#2563EB" strokeWidth="2" />
      <Path d="M8 12h8M12 9v6" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

function ExpenseIcon() {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="6" width="18" height="12" rx="2" stroke="#2563EB" strokeWidth="2" />
      <Path d="M8 12h8" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

// Chart data
const dailyData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  yLabels: ['15k', '10k', '5k', '1k'],
  bars: [
    { v1: 25, v2: 15 },
    { v1: 40, v2: 20 },
    { v1: 35, v2: 50 },
    { v1: 30, v2: 25 },
    { v1: 55, v2: 10 },
    { v1: 90, v2: 60 },
    { v1: 45, v2: 30 },
  ],
  income: '$4,120.00',
  expense: '$1,187.40',
};

const weeklyData = {
  labels: ['1st Week', '2nd Week', '3rd Week', '4th Week'],
  yLabels: ['15k', '10k', '5k', '1k'],
  bars: [
    { v1: 30, v2: 20 },
    { v1: 60, v2: 40 },
    { v1: 95, v2: 85 },
    { v1: 45, v2: 55 },
  ],
  income: '$11,420.00',
  expense: '$20,000.20',
};

const monthlyData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  yLabels: ['15k', '10k', '5k', '1k'],
  bars: [
    { v1: 35, v2: 25 },
    { v1: 50, v2: 35 },
    { v1: 90, v2: 60 },
    { v1: 70, v2: 95 },
    { v1: 85, v2: 55 },
    { v1: 65, v2: 45 },
  ],
  income: '$47,200.00',
  expense: '$35,510.20',
};

const yearData = {
  labels: ['2019', '2020', '2021', '2022', '2023'],
  yLabels: ['100k', '80k', '60k', '50k'],
  bars: [
    { v1: 55, v2: 50 },
    { v1: 60, v2: 55 },
    { v1: 75, v2: 95 },
    { v1: 65, v2: 85 },
    { v1: 70, v2: 60 },
  ],
  income: '$430,560.00',
  expense: '$320,300.00',
};

type ChartData = typeof dailyData;

const periodMap: Record<string, ChartData> = {
  Daily: dailyData,
  Weekly: weeklyData,
  Monthly: monthlyData,
  Year: yearData,
};

// Bar Chart Component
function BarChart({ data }: { data: ChartData }) {
  const chartW = 310;
  const chartH = 150;
  const barW = 12;
  const yLabels = data.yLabels;
  const baseX = 35;
  const usableW = chartW - baseX - 10;
  const gap = usableW / data.labels.length;

  return (
    <Svg width={chartW} height={chartH + 30}>
      {/* Y labels & grid */}
      {yLabels.map((label, i) => {
        const y = 10 + (i * (chartH - 20)) / (yLabels.length - 1);
        return (
          <G key={label}>
            <SvgText x={2} y={y + 4} fontSize="9" fill="#A0BDD4">{label}</SvgText>
            <Line x1={baseX} y1={y} x2={chartW - 10} y2={y} stroke="#E8F0FE" strokeWidth="1" strokeDasharray="4 2" />
          </G>
        );
      })}

      {/* Bars */}
      {data.bars.map((bar, i) => {
        const cx = baseX + gap * i + gap / 2;
        const h1 = (bar.v1 / 100) * (chartH - 30);
        const h2 = (bar.v2 / 100) * (chartH - 30);
        const bottomY = chartH - 10;

        return (
          <G key={data.labels[i]}>
            <Rect x={cx - barW / 2 - 4} y={bottomY - h1} width={barW} height={h1} rx={3} fill="#1B3A4B" />
            <Rect x={cx + 4} y={bottomY - h2} width={barW} height={h2} rx={3} fill="#2563EB" />
            <SvgText x={cx + 2} y={chartH + 14} fontSize="8" fill="#6B7C8A" textAnchor="middle">
              {data.labels[i]}
            </SvgText>
          </G>
        );
      })}

      {/* X axis */}
      <Line x1={baseX} y1={chartH - 10} x2={chartW - 10} y2={chartH - 10} stroke="#E8F0FE" strokeWidth="1" />
    </Svg>
  );
}

// Target Card with circular progress
function TargetCard({ label, percent, color }: { label: string; percent: number; color: string }) {
  const size = 90;
  const strokeWidth = 6;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percent / 100);

  return (
    <View style={targetStyles.card}>
      <View style={{ alignItems: 'center' }}>
        <Svg width={size} height={size}>
          <Circle cx={size / 2} cy={size / 2} r={radius} stroke="#E8F0FE" strokeWidth={strokeWidth} fill="none" />
          <Circle
            cx={size / 2} cy={size / 2} r={radius}
            stroke={color} strokeWidth={strokeWidth} fill="none"
            strokeDasharray={`${circumference}`} strokeDashoffset={dashOffset}
            strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>
        <View style={targetStyles.percentWrap}>
          <Text style={targetStyles.percentText}>{percent}%</Text>
        </View>
      </View>
      <Text style={targetStyles.label}>{label}</Text>
    </View>
  );
}

const targetStyles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  percentWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
    marginTop: 8,
  },
});

const periods = ['Daily', 'Weekly', 'Monthly', 'Year'];

export default function StatisticsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedPeriod, setSelectedPeriod] = useState('Daily');

  const currentData = periodMap[selectedPeriod];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
            <BackIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Analysis</Text>
          <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}>
            <BellIcon />
          </TouchableOpacity>
        </View>

        {/* Balance Summary */}
        <View style={styles.balanceSection}>
          <View style={styles.balanceRow}>
            <View style={styles.balanceItem}>
              <View style={styles.balanceLabelRow}>
                <CheckIcon />
                <Text style={styles.balanceLabel}> Total Balance</Text>
              </View>
              <Text style={styles.balanceAmount}>$7,783.00</Text>
            </View>
            <View style={styles.balanceItem}>
              <View style={styles.balanceLabelRow}>
                <CheckIcon />
                <Text style={styles.balanceLabel}> Total Expense</Text>
              </View>
              <Text style={styles.expenseAmount}>-$1.187.40</Text>
            </View>
          </View>

          {/* Progress */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill}>
                <Text style={styles.progressText}>30%</Text>
              </View>
            </View>
            <Text style={styles.progressMax}>$20,000.00</Text>
          </View>

          <View style={styles.noteRow}>
            <CheckIcon />
            <Text style={styles.noteText}> 30% Of Your Expenses, Looks Good.</Text>
          </View>
        </View>

        {/* Period Tabs */}
        <View style={styles.periodRow}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              style={[styles.periodTab, selectedPeriod === period && styles.periodTabActive]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[styles.periodTabText, selectedPeriod === period && styles.periodTabTextActive]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Chart Card */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Income & Expenses</Text>
            <View style={styles.chartActions}>
              <TouchableOpacity style={styles.chartActionBtn} onPress={() => router.push('/search')}>
                <SearchIcon />
              </TouchableOpacity>
              <TouchableOpacity style={styles.chartActionBtn} onPress={() => router.push('/calendar')}>
                <CalendarIcon />
              </TouchableOpacity>
            </View>
          </View>
          <BarChart data={currentData} />
        </View>

        {/* Income / Expense Summary */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <IncomeIcon />
            <Text style={styles.summaryLabel}>Income</Text>
            <Text style={styles.summaryAmount}>{currentData.income}</Text>
          </View>
          <View style={styles.summaryItem}>
            <ExpenseIcon />
            <Text style={styles.summaryLabel}>Expense</Text>
            <Text style={styles.summaryAmountExp}>{currentData.expense}</Text>
          </View>
        </View>

        {/* My Targets */}
        <View style={styles.targetsSection}>
          <Text style={styles.targetsTitle}>My Targets</Text>
          <View style={styles.targetsRow}>
            <TargetCard label="Travel" percent={30} color="#2563EB" />
            <TargetCard label="Car" percent={50} color="#2563EB" />
          </View>
        </View>

        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A8D4F5',
  },
  // Header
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
  // Balance
  balanceSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  balanceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  balanceItem: {},
  balanceLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  balanceLabel: {
    fontSize: 11,
    color: '#3A6B8A',
  },
  balanceAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  expenseAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FF6B6B',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 28,
    backgroundColor: '#8FC7E8',
    borderRadius: 14,
    overflow: 'hidden',
    marginRight: 10,
  },
  progressFill: {
    width: '30%',
    height: '100%',
    backgroundColor: '#4ADE80',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  progressMax: {
    fontSize: 12,
    color: '#3A6B8A',
    fontWeight: '600',
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  noteText: {
    fontSize: 12,
    color: '#3A6B8A',
  },
  // Period
  periodRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 16,
  },
  periodTab: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E7EE',
  },
  periodTabActive: {
    backgroundColor: '#1B3A4B',
    borderColor: '#1B3A4B',
  },
  periodTabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7C8A',
  },
  periodTabTextActive: {
    color: '#FFFFFF',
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
  // Summary
  summaryRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 14,
    marginBottom: 24,
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  summaryLabel: {
    fontSize: 13,
    color: '#6B7C8A',
    fontWeight: '600',
    marginTop: 6,
  },
  summaryAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
    marginTop: 4,
  },
  summaryAmountExp: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2563EB',
    marginTop: 4,
  },
  // Targets
  targetsSection: {
    paddingHorizontal: 20,
  },
  targetsTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
    marginBottom: 14,
  },
  targetsRow: {
    flexDirection: 'row',
    gap: 14,
  },
});
