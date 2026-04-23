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
import StatusBadge from '../components/ui/StatusBadge';
import { BorderRadius, Colors, Shadows, Spacing } from '../constants/theme';

const todayClasses = [
{ course: 'Data Structures & Algorithms', lecturer: 'Green Sandag', time: '08:00 – 09:40', room: 'gk1-101', status: 'Present' as const },
{ course: 'Object Oriented Programming', lecturer: 'Green Mandias', time: '10:00 – 11:40', room: 'gk1-103', status: 'Present' as const },
{ course: 'Database Systems', lecturer: 'George Tangka', time: '13:00 – 14:40', room: 'gk2-104', status: null },
{ course: 'Software Engineering', lecturer: 'Raissa Camilla', time: '15:00 – 16:40', room: 'gk2-111', status: null },
];

const statusVariant = {
  Present: 'success' as const,
  Absent: 'danger' as const,
  Late: 'warning' as const,
};

export default function AttendanceScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      {/* Header */}
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Attendance</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: Colors.successLight }]}>
          <Text style={[styles.statValue, { color: Colors.success }]}>92%</Text>
          <Text style={styles.statLabel}>Present</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: Colors.warningLight }]}>
          <Text style={[styles.statValue, { color: Colors.warning }]}>5%</Text>
          <Text style={styles.statLabel}>Late</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: Colors.dangerLight }]}>
          <Text style={[styles.statValue, { color: Colors.danger }]}>3%</Text>
          <Text style={styles.statLabel}>Absent</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Today's Classes</Text>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {todayClasses.map((cls, idx) => (
          <View key={idx} style={styles.classCard}>
            <View style={styles.classHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.courseName}>{cls.course}</Text>
                <Text style={styles.lecturerName}>{cls.lecturer}</Text>
              </View>
              {cls.status ? (
                <StatusBadge label={cls.status} variant={statusVariant[cls.status]} />
              ) : (
                <View style={styles.pendingBadge}>
                  <Text style={styles.pendingText}>Pending</Text>
                </View>
              )}
            </View>
            <View style={styles.classDetails}>
              <View style={styles.detailItem}>
                <Ionicons name="time-outline" size={14} color={Colors.textTertiary} />
                <Text style={styles.detailText}>{cls.time}</Text>
              </View>
              <View style={styles.detailItem}>
                <Ionicons name="location-outline" size={14} color={Colors.textTertiary} />
                <Text style={styles.detailText}>{cls.room}</Text>
              </View>
            </View>
            {!cls.status && (
              <TouchableOpacity activeOpacity={0.85}>
                <LinearGradient
                  colors={[Colors.primary, Colors.primaryLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.checkInBtn}
                >
                  <Ionicons name="finger-print" size={18} color={Colors.white} />
                  <Text style={styles.checkInText}>Check In</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        ))}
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
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.white,
  },
  backBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.md,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    paddingHorizontal: Spacing.xxl,
    marginBottom: Spacing.md,
  },
  list: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
  },
  classCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.card,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  lecturerName: {
    fontSize: 13,
    color: Colors.textTertiary,
  },
  pendingBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pendingText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.textTertiary,
  },
  classDetails: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  detailText: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  checkInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  checkInText: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.white,
  },
});
