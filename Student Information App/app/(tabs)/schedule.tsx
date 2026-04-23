import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BorderRadius, Colors, Shadows, Spacing } from '../../constants/theme';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

// Data dummy, nanti tinggal ganti dgn backend
// Format: { course, code, time, room, lecturer, color }
// Warna diambil dari course di courses.tsx, biar konsisten
const scheduleData: Record<string, Array<{
  course: string;
  code: string;
  time: string;
  room: string;
  lecturer: string;
  color: string;
}>> = {
  Monday: [
    { course: 'Data Structures & Algorithms', code: 'CS201', time: '08:00 – 09:40', room: 'gk1-101', lecturer: 'Green Sandag', color: '#2563EB' },
    { course: 'Object Oriented Programming', code: 'CS202', time: '10:00 – 11:40', room: 'gk1-103', lecturer: 'Green Mandias', color: '#7C3AED' },
    { course: 'Database Systems', code: 'CS301', time: '13:00 – 14:40', room: 'gk2-104', lecturer: 'George Tangka', color: '#059669' },
  ],
  Tuesday: [
    { course: 'Calculus II', code: 'MA201', time: '08:00 – 09:40', room: 'gk1-105', lecturer: 'Raissa Camilla', color: '#D97706' },
    { course: 'Computer Networks', code: 'CS303', time: '10:00 – 11:40', room: 'gk2-108', lecturer: 'Green Sandag', color: '#DC2626' },
  ],
  Wednesday: [
    { course: 'Data Structures & Algorithms', code: 'CS201', time: '08:00 – 09:40', room: 'gk1-102', lecturer: 'George Tangka', color: '#2563EB' },
    { course: 'Software Engineering', code: 'CS304', time: '13:00 – 14:40', room: 'gk2-111', lecturer: 'Green Mandias', color: '#0891B2' },
    { course: 'English for IT', code: 'EN201', time: '15:00 – 16:40', room: 'gk2-115', lecturer: 'Raissa Camilla', color: '#6D28D9' },
  ],
  Thursday: [
    { course: 'Object Oriented Programming', code: 'CS202', time: '10:00 – 11:40', room: 'gk1-104', lecturer: 'Green Sandag', color: '#7C3AED' },
    { course: 'Database Systems', code: 'CS301', time: '13:00 – 14:40', room: 'gk2-117', lecturer: 'George Tangka', color: '#059669' },
  ],
  Friday: [
    { course: 'Calculus II', code: 'MA201', time: '08:00 – 09:40', room: 'gk1-101', lecturer: 'Raissa Camilla', color: '#D97706' },
    { course: 'Computer Networks', code: 'CS303', time: '13:00 – 14:40', room: 'gk2-119', lecturer: 'Green Mandias', color: '#DC2626' },
  ],
};

export default function ScheduleScreen() {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const classes = scheduleData[selectedDay] || [];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Class Schedule</Text>
        <Text style={styles.headerSubtitle}>Spring Semester 2025/2026</Text>
      </View>

      {/* Day Selector */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.dayRow}
      >
        {days.map((day) => (
          <TouchableOpacity
            key={day}
            style={[styles.dayPill, selectedDay === day && styles.dayPillActive]}
            onPress={() => setSelectedDay(day)}
          >
            <Text style={[styles.dayText, selectedDay === day && styles.dayTextActive]}>
              {day.slice(0, 3)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Classes */}
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        <Text style={styles.dayLabel}>{selectedDay}</Text>
        {classes.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons name="calendar-outline" size={48} color={Colors.textTertiary} />
            <Text style={styles.emptyText}>No classes this day</Text>
          </View>
        ) : (
          classes.map((cls, idx) => (
            <View key={idx} style={styles.classCard}>
              <View style={[styles.accent, { backgroundColor: cls.color }]} />
              <View style={styles.classContent}>
                <View style={styles.timeRow}>
                  <Ionicons name="time-outline" size={14} color={cls.color} />
                  <Text style={[styles.timeText, { color: cls.color }]}>{cls.time}</Text>
                </View>
                <Text style={styles.courseTitle}>{cls.course}</Text>
                <Text style={styles.courseCode}>{cls.code}</Text>
                <View style={styles.detailRow}>
                  <View style={styles.detailItem}>
                    <Ionicons name="location-outline" size={14} color={Colors.textTertiary} />
                    <Text style={styles.detailText}>{cls.room}</Text>
                  </View>
                  <View style={styles.detailItem}>
                    <Ionicons name="person-outline" size={14} color={Colors.textTertiary} />
                    <Text style={styles.detailText}>{cls.lecturer}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))
        )}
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
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  dayRow: {
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.white,
    gap: Spacing.sm,
  },
  dayPill: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.inputBg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  dayTextActive: {
    color: Colors.white,
  },
  list: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
  },
  dayLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  classCard: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    flexDirection: 'row',
    overflow: 'hidden',
    marginBottom: Spacing.md,
    ...Shadows.card,
  },
  accent: {
    width: 5,
  },
  classContent: {
    flex: 1,
    padding: Spacing.lg,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  timeText: {
    fontSize: 13,
    fontWeight: '600',
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  courseCode: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    gap: 16,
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
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textTertiary,
    marginTop: Spacing.md,
  },
});
