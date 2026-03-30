import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Line, Rect, G } from 'react-native-svg';

// Icons
function BellIcon() {
  return (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9z" stroke="#1B3A4B" strokeWidth="2" />
      <Path d="M13.73 21a2 2 0 01-3.46 0" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

function CheckIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
      <Rect x="2" y="2" width="20" height="20" rx="4" fill="#2563EB" />
      <Path d="M7 12l4 4 6-7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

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

function PlusIcon({ size = 28, color = '#fff' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Line x1="12" y1="5" x2="12" y2="19" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <Line x1="5" y1="12" x2="19" y2="12" stroke={color} strokeWidth="3" strokeLinecap="round" />
    </Svg>
  );
}

function BackIcon() {
  return (
    <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
      <Path d="M19 12H5M5 12l7 7M5 12l7-7" stroke="#1B3A4B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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

// Savings ring chart
function SavingsChart({ size = 90 }: { size?: number }) {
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
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#2563EB"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.chartLabelContainer}>
        <Text style={styles.chartLabel}>Savings</Text>
        <Text style={styles.chartLabel}>On Goals</Text>
      </View>
    </View>
  );
}

const transactions = [
  { id: '1', name: 'Salary', time: '18:27 - April 30', category: 'Monthly', amount: '$4.000,00', type: 'income', Icon: SalaryIcon },
  { id: '2', name: 'Groceries', time: '17:00 - April 24', category: 'Pantry', amount: '-$100,00', type: 'expense', Icon: GroceriesIcon },
  { id: '3', name: 'Rent', time: '8:30 - April 15', category: 'Rent', amount: '-$674.40', type: 'expense', Icon: RentIcon },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [selectedPeriod, setSelectedPeriod] = useState('Monthly');
  const [showAddModal, setShowAddModal] = useState(false);
  const [addType, setAddType] = useState<'income' | 'outcome'>('income');

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hi, Welcome Back</Text>
            <Text style={styles.subGreeting}>Good Morning</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn} onPress={() => router.push('/notification')}>
            <BellIcon />
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceRow}>
            <View style={styles.balanceItem}>
              <View style={styles.balanceLabelRow}>
                <CheckIcon />
                <Text style={styles.balanceLabel}> Total Balance</Text>
              </View>
              <Text style={styles.balanceAmount}>$7,783.00</Text>
            </View>
            <View style={styles.balanceDivider} />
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

          <View style={styles.progressNote}>
            <CheckIcon />
            <Text style={styles.progressNoteText}> 30% Of Your Expenses, Looks Good.</Text>
          </View>
        </View>

        {/* Savings Card */}
        <View style={styles.savingsCard}>
          <View style={styles.savingsRow}>
            <SavingsChart />
            <View style={styles.savingsInfo}>
              <View style={styles.savingsInfoItem}>
                <Text style={styles.savingsInfoLabel}>Revenue Last Week</Text>
                <Text style={styles.savingsInfoAmount}>$4,000.00</Text>
              </View>
              <View style={styles.savingsInfoDivider} />
              <View style={styles.savingsInfoItem}>
                <Text style={styles.savingsInfoLabel}>Food Last Week</Text>
                <Text style={styles.savingsInfoExpense}>-$100.00</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Period Tabs */}
        <View style={styles.periodRow}>
          {['Daily', 'Weekly', 'Monthly'].map((period) => (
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

        {/* Transaction List */}
        {transactions.map((tx) => (
          <View key={tx.id} style={styles.txRow}>
            <tx.Icon />
            <View style={styles.txInfo}>
              <Text style={styles.txName}>{tx.name}</Text>
              <Text style={styles.txTime}>{tx.time}</Text>
            </View>
            <View style={styles.txDividerVertical} />
            <Text style={styles.txCategory}>{tx.category}</Text>
            <View style={styles.txDividerVertical} />
            <Text style={[styles.txAmount, tx.type === 'expense' && styles.txAmountExpense]}>
              {tx.amount}
            </Text>
          </View>
        ))}

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Floating Add Button */}
      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => setShowAddModal(true)}
      >
        <PlusIcon />
      </TouchableOpacity>

      {/* Add Transaction Modal */}
      <Modal visible={showAddModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <TouchableOpacity style={styles.modalBack} onPress={() => setShowAddModal(false)}>
              <BackIcon />
            </TouchableOpacity>

            <View style={styles.modalBody}>
              {/* Type selector */}
              <View style={styles.typeRow}>
                <TouchableOpacity style={styles.typeOption} onPress={() => setAddType('income')}>
                  <CheckboxIcon checked={addType === 'income'} />
                  <Text style={styles.typeText}>Income</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.typeOption} onPress={() => setAddType('outcome')}>
                  <CheckboxIcon checked={addType === 'outcome'} />
                  <Text style={styles.typeText}>Outcome</Text>
                </TouchableOpacity>
              </View>

              {/* ADD button */}
              <TouchableOpacity
                style={styles.addButton}
                activeOpacity={0.8}
                onPress={() => setShowAddModal(false)}
              >
                <Text style={styles.addButtonText}>ADD</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F6FF',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  subGreeting: {
    fontSize: 13,
    color: '#6B7C8A',
    marginTop: 2,
  },
  bellBtn: {
    padding: 8,
  },
  // Balance Card
  balanceCard: {
    backgroundColor: '#1B3A4B',
    borderRadius: 18,
    padding: 20,
    marginBottom: 16,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  balanceItem: {
    flex: 1,
  },
  balanceLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  balanceLabel: {
    fontSize: 11,
    color: '#A0BDD4',
  },
  balanceAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  expenseAmount: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FF6B6B',
  },
  balanceDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#3A5A6B',
    marginHorizontal: 12,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressBar: {
    flex: 1,
    height: 28,
    backgroundColor: '#2A4F63',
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
    color: '#A0BDD4',
    fontWeight: '600',
  },
  progressNote: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressNoteText: {
    fontSize: 11,
    color: '#A0BDD4',
  },
  // Savings Card
  savingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  savingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chartLabelContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  chartLabel: {
    fontSize: 10,
    color: '#1B3A4B',
    fontWeight: '600',
  },
  savingsInfo: {
    flex: 1,
    marginLeft: 20,
  },
  savingsInfoItem: {
    marginVertical: 4,
  },
  savingsInfoLabel: {
    fontSize: 12,
    color: '#6B7C8A',
  },
  savingsInfoAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  savingsInfoExpense: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2563EB',
  },
  savingsInfoDivider: {
    height: 1,
    backgroundColor: '#E8F0FE',
    marginVertical: 8,
  },
  // Period Tabs
  periodRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  periodTab: {
    paddingHorizontal: 20,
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
  // Transactions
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
    width: 40,
    height: 40,
    borderRadius: 12,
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
  txDividerVertical: {
    width: 1,
    height: 30,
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
  txAmountExpense: {
    color: '#2563EB',
  },
  // FAB
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(168, 212, 245, 0.95)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    flex: 1,
  },
  modalBack: {
    padding: 20,
    paddingTop: 60,
  },
  modalBody: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 100,
  },
  typeRow: {
    flexDirection: 'row',
    gap: 40,
    marginBottom: 30,
  },
  typeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1B3A4B',
  },
  addButton: {
    backgroundColor: '#2563EB',
    paddingVertical: 16,
    paddingHorizontal: 80,
    borderRadius: 25,
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});
