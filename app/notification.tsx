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
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';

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

function ReminderIcon() {
  return (
    <View style={[styles.notifIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9z" stroke="#2563EB" strokeWidth="2" />
        <Path d="M13.73 21a2 2 0 01-3.46 0" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

function UpdateIcon() {
  return (
    <View style={[styles.notifIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" fill="none" />
      </Svg>
    </View>
  );
}

function TransactionIcon() {
  return (
    <View style={[styles.notifIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Circle cx="12" cy="12" r="9" stroke="#2563EB" strokeWidth="2" />
        <Path d="M12 7v5l3.5 3.5" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    </View>
  );
}

function ExpenseIcon() {
  return (
    <View style={[styles.notifIcon, { backgroundColor: '#E8F2FF' }]}>
      <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
        <Path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="#2563EB" strokeWidth="2" strokeLinejoin="round" />
        <Path d="M14 2v6h6" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <Path d="M9 15h6M9 11h6" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
      </Svg>
    </View>
  );
}

type NotificationItem = {
  id: string;
  icon: React.FC;
  title: string;
  description: string;
  highlight?: string;
  time: string;
};

type Section = {
  title: string;
  data: NotificationItem[];
};

const sections: Section[] = [
  {
    title: 'Today',
    data: [
      {
        id: '1',
        icon: ReminderIcon,
        title: 'Reminder!',
        description: 'Set up your automatic savings to\nmeet your savings goal...',
        time: '17:00 - April 24',
      },
      {
        id: '2',
        icon: UpdateIcon,
        title: 'New Update',
        description: 'Set up your automatic savings to\nmeet your savings goal...',
        time: '17:00 - April 24',
      },
    ],
  },
  {
    title: 'Yesterday',
    data: [
      {
        id: '3',
        icon: TransactionIcon,
        title: 'Transactions',
        description: 'A new transaction has been registered',
        highlight: 'Groceries | Pantry | -$100,00',
        time: '17:00 - April 24',
      },
      {
        id: '4',
        icon: ReminderIcon,
        title: 'Reminder!',
        description: 'Set up your automatic savings to\nmeet your savings goal...',
        time: '17:00 - April 24',
      },
    ],
  },
  {
    title: 'This Weekend',
    data: [
      {
        id: '5',
        icon: ExpenseIcon,
        title: 'Expense Record',
        description: 'We recommend that you be more\nattentive to your finances.',
        time: '17:00 - April 24',
      },
      {
        id: '6',
        icon: TransactionIcon,
        title: 'Transactions',
        description: 'A new transaction has been registered',
        highlight: 'Food | Dinner | -$70,40',
        time: '17:00 - April 24',
      },
    ],
  },
];

export default function NotificationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notification</Text>
        <TouchableOpacity style={styles.headerBtn}>
          <BellIcon />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          {sections.map((section) => (
            <View key={section.title}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.data.map((item) => (
                <View key={item.id} style={styles.notifRow}>
                  <item.icon />
                  <View style={styles.notifContent}>
                    <Text style={styles.notifTitle}>{item.title}</Text>
                    <Text style={styles.notifDesc}>{item.description}</Text>
                    {item.highlight && (
                      <Text style={styles.notifHighlight}>{item.highlight}</Text>
                    )}
                    <Text style={styles.notifTime}>{item.time}</Text>
                  </View>
                </View>
              ))}
            </View>
          ))}
          <View style={{ height: 20 }} />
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
  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#A8D4F5',
  },
  headerBtn: {
    padding: 6,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1B3A4B',
  },
  // Card
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 8,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  // Section
  sectionTitle: {
    fontSize: 13,
    color: '#8EAFC6',
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 12,
  },
  // Notification item
  notifRow: {
    flexDirection: 'row',
    marginBottom: 18,
    alignItems: 'flex-start',
  },
  notifIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    marginTop: 2,
  },
  notifContent: {
    flex: 1,
  },
  notifTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B3A4B',
    marginBottom: 3,
  },
  notifDesc: {
    fontSize: 12,
    color: '#8EAFC6',
    lineHeight: 17,
  },
  notifHighlight: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 2,
  },
  notifTime: {
    fontSize: 11,
    color: '#A0BDD4',
    marginTop: 4,
    textAlign: 'right',
  },
});
