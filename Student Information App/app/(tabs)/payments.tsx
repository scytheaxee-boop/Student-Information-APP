import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Spacing, Shadows } from '../../constants/theme';

const paymentHistory = [
  { id: '1', label: 'Semester 6 – Tuition Fee', amount: 'Rp 12,500,000', date: 'Jan 15, 2026', status: 'Paid' as const },
  { id: '2', label: 'Semester 5 – Tuition Fee', amount: 'Rp 12,500,000', date: 'Aug 20, 2025', status: 'Paid' as const },
  { id: '3', label: 'Semester 4 – Tuition Fee', amount: 'Rp 11,000,000', date: 'Jan 18, 2025', status: 'Paid' as const },
  { id: '4', label: 'Semester 3 – Tuition Fee', amount: 'Rp 11,000,000', date: 'Aug 15, 2024', status: 'Paid' as const },
];

const statusColors = {
  Paid: { bg: Colors.successLight, text: Colors.success },
  Unpaid: { bg: Colors.dangerLight, text: Colors.danger },
  Partial: { bg: Colors.warningLight, text: Colors.warning },
};

export default function PaymentsScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.headerBar}>
          <Text style={styles.headerTitle}>Tuition Payment</Text>
        </View>

        {/* Outstanding Bill Card */}
        <View style={styles.section}>
          <LinearGradient
            colors={[Colors.primary, Colors.primaryLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.billCard}
          >
            <View style={styles.billHeader}>
              <Text style={styles.billLabel}>Outstanding Balance</Text>
              <Ionicons name="wallet-outline" size={28} color="rgba(255,255,255,0.7)" />
            </View>
            <Text style={styles.billAmount}>Rp 0</Text>
            <Text style={styles.billStatus}>All payments are up to date ✓</Text>

            <View style={styles.billDivider} />

            <View style={styles.billRow}>
              <View>
                <Text style={styles.billDetailLabel}>Due Date</Text>
                <Text style={styles.billDetailValue}>-</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.billDetailLabel}>Semester</Text>
                <Text style={styles.billDetailValue}>Spring 2025/2026</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionBtn} activeOpacity={0.8}>
              <LinearGradient
                colors={[Colors.primary, Colors.primaryLight]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.payNowGradient}
              >
                <Ionicons name="card-outline" size={18} color={Colors.white} />
                <Text style={styles.actionBtnPrimaryText}>Pay Now</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={styles.viewDetailsBtn} activeOpacity={0.8}>
              <Ionicons name="document-text-outline" size={18} color={Colors.primary} />
              <Text style={styles.viewDetailsText}>View Details</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Payment History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment History</Text>
          {paymentHistory.map((item) => {
            const colors = statusColors[item.status];
            return (
              <View key={item.id} style={styles.historyCard}>
                <View style={styles.historyIconWrap}>
                  <Ionicons name="receipt-outline" size={20} color={Colors.primary} />
                </View>
                <View style={styles.historyContent}>
                  <Text style={styles.historyLabel}>{item.label}</Text>
                  <Text style={styles.historyDate}>{item.date}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={styles.historyAmount}>{item.amount}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: colors.bg }]}>
                    <Text style={[styles.statusText, { color: colors.text }]}>{item.status}</Text>
                  </View>
                </View>
              </View>
            );
          })}
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  headerBar: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.white,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  section: {
    paddingHorizontal: Spacing.xxl,
    marginTop: Spacing.xl,
  },
  billCard: {
    borderRadius: BorderRadius.xxl,
    padding: Spacing.xxl,
    ...Shadows.cardHeavy,
  },
  billHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  billLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500',
  },
  billAmount: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  billStatus: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '500',
  },
  billDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: Spacing.lg,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  billDetailLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 2,
  },
  billDetailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  actionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  actionBtn: {
    flex: 1,
  },
  payNowGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
    ...Shadows.button,
  },
  actionBtnPrimaryText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
  },
  viewDetailsBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    gap: Spacing.sm,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  viewDetailsText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.primary,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  historyCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.card,
  },
  historyIconWrap: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  historyContent: {
    flex: 1,
  },
  historyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  historyDate: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  historyAmount: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
  },
});
