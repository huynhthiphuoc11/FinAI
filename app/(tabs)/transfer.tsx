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
import Svg, { Path, Rect, Line, Circle } from 'react-native-svg';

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

function IncomeBoxIcon({ active }: { active: boolean }) {
  const color = active ? '#FFFFFF' : '#2563EB';
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="6" width="18" height="12" rx="2" stroke={color} strokeWidth="2" />
      <Path d="M8 12h8M12 9v6" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

function ExpenseBoxIcon({ active }: { active: boolean }) {
  const color = active ? '#FFFFFF' : '#2563EB';
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Rect x="3" y="6" width="18" height="12" rx="2" stroke={color} strokeWidth="2" />
      <Path d="M8 12h8" stroke={color} strokeWidth="2" strokeLinecap="round" />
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

// Transaction icons
function SalaryIcon() {
  return (
    <View style={[styles.txIcon, { backgroundColor: '#2563EB' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Rect x="2" y="5" width="20" height="14" rx="2" stroke="white" strokeWidth="2" />
        <Line x1="2" y1="10" x2="22" y2="10" stroke="white" strokeWidth="2" />
      </Svg>
    </View>
  );
}

function GroceriesIcon() {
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

function RentIcon() {
  return (
    <View style={[styles.txIcon, { backgroundColor: '#2563EB' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="white" strokeWidth="2" />
        <Path d="M9 21V14h6v7" stroke="white" strokeWidth="2" />
      </Svg>
    </View>
  );
}

function TransportIcon() {
  return (
    <View style={[styles.txIcon, { backgroundColor: '#2563EB' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M5 17h14M7 17V7a2 2 0 012-2h6a2 2 0 012 2v10" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <Circle cx="8.5" cy="19.5" r="1.5" stroke="white" strokeWidth="1.5" />
        <Circle cx="15.5" cy="19.5" r="1.5" stroke="white" strokeWidth="1.5" />
        <Line x1="7" y1="11" x2="17" y2="11" stroke="white" strokeWidth="1.5" />
      </Svg>
    </View>
  );
}

function FoodIcon() {
  return (
    <View style={[styles.txIcon, { backgroundColor: '#2563EB' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Path d="M18 8h1a4 4 0 010 8h-1" stroke="white" strokeWidth="2" />
        <Path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" stroke="white" strokeWidth="2" />
        <Line x1="6" y1="1" x2="6" y2="4" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <Line x1="10" y1="1" x2="10" y2="4" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <Line x1="14" y1="1" x2="14" y2="4" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

function OthersIcon() {
  return (
    <View style={[styles.txIcon, { backgroundColor: '#5BA3E6' }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2" />
        <Circle cx="12" cy="12" r="3" fill="white" />
      </Svg>
    </View>
  );
}

// Data
type Transaction = {
  id: string;
  name: string;
  time: string;
  category: string;
  amount: string;
  type: 'income' | 'expense';
  Icon: React.FC;
};

type MonthSection = {
  month: string;
  data: Transaction[];
};

const allTransactions: MonthSection[] = [
  {
    month: 'April',
    data: [
      { id: '1', name: 'Salary', time: '18:27 - April 30', category: 'Monthly', amount: '$4,000,00', type: 'income', Icon: SalaryIcon },
      { id: '2', name: 'Groceries', time: '17:00 - April 24', category: 'Pantry', amount: '-$100,00', type: 'expense', Icon: GroceriesIcon },
      { id: '3', name: 'Rent', time: '8:30 - April 15', category: 'Rent', amount: '-$674,40', type: 'expense', Icon: RentIcon },
      { id: '4', name: 'Transport', time: '7:30 - April 08', category: 'Fuel', amount: '-$4,13', type: 'expense', Icon: TransportIcon },
    ],
  },
  {
    month: 'March',
    data: [
      { id: '5', name: 'Food', time: '19:30 - March 31', category: 'Dinner', amount: '-$70,40', type: 'expense', Icon: FoodIcon },
    ],
  },
];

const incomeTransactions: MonthSection[] = [
  {
    month: 'April',
    data: [
      { id: '1', name: 'Salary', time: '18:27 - April 30', category: 'Monthly', amount: '$4,000,00', type: 'income', Icon: SalaryIcon },
      { id: '6', name: 'Others', time: '17:00 - April 24', category: 'Payments', amount: '$120,00', type: 'income', Icon: OthersIcon },
    ],
  },
  {
    month: 'March',
    data: [
      { id: '7', name: 'Salary', time: '18:39 - March 31', category: 'Monthly', amount: '$4,000,00', type: 'income', Icon: SalaryIcon },
      { id: '8', name: 'Others', time: '9:30 - April 12', category: 'Upwork', amount: '$340,00', type: 'income', Icon: OthersIcon },
    ],
  },
  {
    month: 'February',
    data: [
      { id: '9', name: 'Others', time: '19:30 - March 31', category: 'Upwork', amount: '$340,00', type: 'income', Icon: OthersIcon },
    ],
  },
];

const expenseTransactions: MonthSection[] = [
  {
    month: 'April',
    data: [
      { id: '2', name: 'Groceries', time: '17:00 - April 24', category: 'Pantry', amount: '-$100,00', type: 'expense', Icon: GroceriesIcon },
      { id: '3', name: 'Rent', time: '8:30 - April 15', category: 'Rent', amount: '-$674,40', type: 'expense', Icon: RentIcon },
      { id: '4', name: 'Transport', time: '7:30 - April 08', category: 'Fuel', amount: '-$4,13', type: 'expense', Icon: TransportIcon },
    ],
  },
  {
    month: 'March',
    data: [
      { id: '5', name: 'Food', time: '19:30 - March 31', category: 'Dinner', amount: '-$70,40', type: 'expense', Icon: FoodIcon },
      { id: '10', name: 'Rent', time: '18:39 - March 31', category: 'Rent', amount: '-$674,40', type: 'expense', Icon: RentIcon },
    ],
  },
];

type FilterType = 'all' | 'income' | 'expense';

const dataMap: Record<FilterType, MonthSection[]> = {
  all: allTransactions,
  income: incomeTransactions,
  expense: expenseTransactions,
};

export default function TransactionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<FilterType>('all');

  const sections = dataMap[filter];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
            <BackIcon />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Transaction</Text>
          <TouchableOpacity style={styles.headerBtn} onPress={() => router.push('/notification')}>
            <BellIcon />
          </TouchableOpacity>
        </View>

        {/* Total Balance Card */}
        <View style={styles.totalCardWrap}>
          <View style={styles.totalCard}>
            <Text style={styles.totalLabel}>Total Balance</Text>
            <Text style={styles.totalAmount}>$7,783.00</Text>
          </View>
        </View>

        {/* Income / Expense Filter Cards */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterCard, filter === 'income' && styles.filterCardActive]}
            activeOpacity={0.8}
            onPress={() => setFilter(filter === 'income' ? 'all' : 'income')}
          >
            <IncomeBoxIcon active={filter === 'income'} />
            <Text style={[styles.filterLabel, filter === 'income' && styles.filterLabelActive]}>Income</Text>
            <Text style={[styles.filterAmount, filter === 'income' && styles.filterAmountActive]}>$4,120.00</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterCard, filter === 'expense' && styles.filterCardActive]}
            activeOpacity={0.8}
            onPress={() => setFilter(filter === 'expense' ? 'all' : 'expense')}
          >
            <ExpenseBoxIcon active={filter === 'expense'} />
            <Text style={[styles.filterLabel, filter === 'expense' && styles.filterLabelActive]}>Expense</Text>
            <Text style={[styles.filterAmountExp, filter === 'expense' && styles.filterAmountActive]}>$1.187.40</Text>
          </TouchableOpacity>
        </View>

        {/* Transaction List Card */}
        <View style={styles.txCard}>
          {sections.map((section) => (
            <View key={section.month}>
              {/* Month header */}
              <View style={styles.monthRow}>
                <Text style={styles.monthTitle}>{section.month}</Text>
                <TouchableOpacity onPress={() => router.push('/calendar')}>
                  <CalendarSmallIcon />
                </TouchableOpacity>
              </View>

              {/* Transactions */}
              {section.data.map((tx) => (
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
          ))}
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
  // Total card
  totalCardWrap: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  totalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  totalLabel: {
    fontSize: 13,
    color: '#6B7C8A',
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1B3A4B',
    marginTop: 4,
  },
  // Filter cards
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 14,
    marginBottom: 20,
  },
  filterCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  filterCardActive: {
    backgroundColor: '#2563EB',
  },
  filterLabel: {
    fontSize: 13,
    color: '#6B7C8A',
    fontWeight: '600',
    marginTop: 6,
  },
  filterLabelActive: {
    color: '#FFFFFF',
  },
  filterAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
    marginTop: 4,
  },
  filterAmountExp: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2563EB',
    marginTop: 4,
  },
  filterAmountActive: {
    color: '#FFFFFF',
  },
  // Transaction card
  txCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    minHeight: 400,
  },
  monthRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  monthTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  // Transaction row
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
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
    minWidth: 55,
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
