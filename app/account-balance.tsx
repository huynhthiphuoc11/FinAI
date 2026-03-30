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
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';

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

function TransportTxIcon() {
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

const transactions = [
  { id: '1', name: 'Salary', time: '18:27 - April 30', category: 'Monthly', amount: '$4,000,00', type: 'income', Icon: SalaryTxIcon },
  { id: '2', name: 'Groceries', time: '17:00 - April 24', category: 'Pantry', amount: '-$100,00', type: 'expense', Icon: GroceriesTxIcon },
  { id: '3', name: 'Rent', time: '8:30 - April 15', category: 'Rent', amount: '-$674,40', type: 'expense', Icon: RentTxIcon },
  { id: '4', name: 'Transport', time: '9:30 - April 08', category: 'Fuel', amount: '-$4,13', type: 'expense', Icon: TransportTxIcon },
];

export default function AccountBalanceScreen() {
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
          <Text style={styles.headerTitle}>Account Balance</Text>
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

          {/* Progress bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={styles.progressFill}>
                <Text style={styles.progressText}>30%</Text>
              </View>
            </View>
            <Text style={styles.progressMax}>$20,000.00</Text>
          </View>
        </View>

        {/* Income / Expense Cards */}
        <View style={styles.summaryCards}>
          <View style={styles.summaryCard}>
            <IncomeIcon />
            <Text style={styles.summaryCardLabel}>Income</Text>
            <Text style={styles.summaryCardAmount}>$4,000.00</Text>
          </View>
          <View style={styles.summaryCard}>
            <ExpenseIcon />
            <Text style={styles.summaryCardLabel}>Expense</Text>
            <Text style={styles.summaryCardAmountExp}>$1.187.40</Text>
          </View>
        </View>

        {/* Note */}
        <View style={styles.noteRow}>
          <CheckIcon />
          <Text style={styles.noteText}> 30% Of Your Expenses, Looks Good.</Text>
        </View>

        {/* Transactions */}
        <View style={styles.transactionsCard}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.transactionsTitle}>Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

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
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerBtn: {
    padding: 6,
  },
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
    fontSize: 24,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  expenseAmount: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FF6B6B',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
  // Summary Cards
  summaryCards: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 14,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  summaryCardLabel: {
    fontSize: 13,
    color: '#6B7C8A',
    fontWeight: '600',
    marginTop: 8,
  },
  summaryCardAmount: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
    marginTop: 4,
  },
  summaryCardAmountExp: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
    marginTop: 4,
  },
  // Note
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  noteText: {
    fontSize: 12,
    color: '#3A6B8A',
  },
  // Transactions
  transactionsCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
    minHeight: 400,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  transactionsTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  seeAll: {
    fontSize: 13,
    color: '#6B7C8A',
    fontWeight: '500',
  },
  // Transaction row
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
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
