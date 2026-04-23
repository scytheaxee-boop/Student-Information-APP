import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ActionCard from '../../components/ui/ActionCard';
import SummaryCard from '../../components/ui/SummaryCard';
import { BorderRadius, Colors, Shadows, Spacing } from '../../constants/theme';

const quickActions = [
  { icon: 'finger-print' as const, label: 'Absen', route: '/attendance', color: '#7C3AED' },
  { icon: 'calendar' as const, label: 'Class Schedule', route: '/(tabs)/schedule', color: '#2563EB' },
  { icon: 'laptop' as const, label: 'LMS', route: '/lms', color: '#0891B2' },
  { icon: 'card' as const, label: 'Tuition Payment', route: '/(tabs)/payments', color: '#059669' },
  { icon: 'document-text' as const, label: 'Pre Registration', route: '/pre-registration', color: '#D97706' },
  { icon: 'id-card' as const, label: 'Digital ID Card', route: '/digital-id', color: '#DC2626' },
  { icon: 'notifications' as const, label: 'Notifications', route: '/notifications', color: '#7C3AED' },
];

export default function DashboardScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[Colors.primary, Colors.primaryLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Hello, Jay 👋</Text>
              <Text style={styles.semester}>Spring Semester 2025/2026</Text>
            </View>
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => router.push('/notifications')}
            >
              <Ionicons name="notifications-outline" size={22} color={Colors.white} />
              <View style={styles.notifBadge} />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <SummaryCard icon="today" title="Today's Classes" value="4" color="#2563EB" />
          <SummaryCard icon="checkmark-circle" title="Attendance" value="92%" color="#059669" />
          <SummaryCard icon="document" title="Assignments" value="3" color="#D97706" />
          <SummaryCard icon="wallet" title="Tuition" value="Paid" color="#22C55E" />
        </View>

        {/* Today's Schedule Preview */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/schedule')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.scheduleCard}>
            <View style={[styles.scheduleAccent, { backgroundColor: '#2563EB' }]} />
            <View style={styles.scheduleContent}>
              <Text style={styles.scheduleTime}>08:00 – 09:40</Text>
              <Text style={styles.scheduleCourse}>Data Structures & Algorithms</Text>
              <View style={styles.scheduleInfoRow}>
                <Ionicons name="location-outline" size={14} color={Colors.textTertiary} />
                <Text style={styles.scheduleInfo}>GK2-119</Text>
                <Ionicons name="person-outline" size={14} color={Colors.textTertiary} style={{ marginLeft: 12 }} />
                <Text style={styles.scheduleInfo}>Raissa Camilla</Text>
              </View>
            </View>
          </View>
          <View style={styles.scheduleCard}>
            <View style={[styles.scheduleAccent, { backgroundColor: '#7C3AED' }]} />
            <View style={styles.scheduleContent}>
              <Text style={styles.scheduleTime}>10:00 – 11:40</Text>
              <Text style={styles.scheduleCourse}>Object Oriented Programming</Text>
              <View style={styles.scheduleInfoRow}>
                <Ionicons name="location-outline" size={14} color={Colors.textTertiary} />
                <Text style={styles.scheduleInfo}>GK1-205</Text>
                <Ionicons name="person-outline" size={14} color={Colors.textTertiary} style={{ marginLeft: 12 }} />
                <Text style={styles.scheduleInfo}>Prof. Liem</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            {quickActions.map((action, index) => (
              <ActionCard
                key={index}
                icon={action.icon}
                label={action.label}
                color={action.color}
                onPress={() => router.push(action.route as any)}
              />
            ))}
          </View>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 36,
    paddingHorizontal: Spacing.xxl,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  semester: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifBadge: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.danger,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  summaryRow: {
    flexDirection: 'row',
    marginTop: -20,
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  section: {
    paddingHorizontal: Spacing.xxl,
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primaryLight,
    marginBottom: Spacing.md,
  },
  scheduleCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: Spacing.md,
    ...Shadows.card,
  },
  scheduleAccent: {
    width: 5,
  },
  scheduleContent: {
    flex: 1,
    padding: Spacing.lg,
  },
  scheduleTime: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryLight,
    marginBottom: 4,
  },
  scheduleCourse: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  scheduleInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scheduleInfo: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginLeft: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});
