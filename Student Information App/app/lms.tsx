import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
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
import { BorderRadius, Colors, Shadows, Spacing } from '../constants/theme';

// Data dummy untuk LMS, nanti mo ganti dengan API
const lmsData = [
  {
    course: 'Data Structures & Algorithms',
    code: 'CS201',
    lecturer: 'Green Sandag',
    color: '#2563EB',
    assignments: 3,
    materials: 12,
  },
  {
    course: 'Object Oriented Programming',
    code: 'CS202',
    lecturer: 'Green Mandias',
    color: '#7C3AED',
    assignments: 2,
    materials: 8,
  },
  {
    course: 'Database Systems',
    code: 'CS301',
    lecturer: 'George Tangka',
    color: '#059669',
    assignments: 1,
    materials: 10,
  },
  {
    course: 'Computer Networks',
    code: 'CS303',
    lecturer: 'Raissa Camilla',
    color: '#DC2626',
    assignments: 2,
    materials: 6,
  },
  {
    course: 'Software Engineering',
    code: 'CS304',
    lecturer: 'Green Sandag',
    color: '#0891B2',
    assignments: 4,
    materials: 15,
  },
];

const quickLinks = [
  { icon: 'document-text-outline' as const, label: 'Assignments', color: '#D97706' },
  { icon: 'book-outline' as const, label: 'Materials', color: '#2563EB' },
  { icon: 'chatbubbles-outline' as const, label: 'Discussion', color: '#059669' },
  { icon: 'cloud-upload-outline' as const, label: 'Submit', color: '#7C3AED' },
];

// JELASKAN LINE DIBAWAH INI
// dimana line yang agar bisa expand dan collapse:
export default function LMSScreen() {
  const router = useRouter();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };  

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>LMS</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {lmsData.map((course, idx) => {
          const isExpanded = expandedIndex === idx;
          return (
            <View key={idx} style={styles.card}>
              <TouchableOpacity
                style={styles.cardHeader}
                activeOpacity={0.7}
                onPress={() => toggle(idx)}
              >
                <View style={[styles.colorDot, { backgroundColor: course.color }]} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.courseName}>{course.course}</Text>
                  <Text style={styles.courseCode}>{course.code} • {course.lecturer}</Text>
                </View>
                <Ionicons
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={20}
                  color={Colors.textTertiary}
                />
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.expandedContent}>
                  <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                      <Text style={styles.statValue}>{course.assignments}</Text>
                      <Text style={styles.statLabel}>Assignments</Text>
                    </View>
                    <View style={styles.statItem}>
                      <Text style={styles.statValue}>{course.materials}</Text>
                      <Text style={styles.statLabel}>Materials</Text>
                    </View>
                  </View>
                  <View style={styles.quickLinks}>
                    {quickLinks.map((link, linkIdx) => (
                      <TouchableOpacity key={linkIdx} style={styles.quickLinkBtn} activeOpacity={0.7}>
                        <View style={[styles.quickLinkIcon, { backgroundColor: link.color + '14' }]}>
                          <Ionicons name={link.icon} size={18} color={link.color} />
                        </View>
                        <Text style={styles.quickLinkLabel}>{link.label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}
            </View>
          );
        })}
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
  list: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    overflow: 'hidden',
    ...Shadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
  },
  colorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: Spacing.md,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  courseCode: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  expandedContent: {
    borderTopWidth: 1,
    borderTopColor: Colors.inputBg,
    padding: Spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statItem: {
    flex: 1,
    backgroundColor: Colors.inputBg,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  quickLinks: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickLinkBtn: {
    alignItems: 'center',
    width: 70,
  },
  quickLinkIcon: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  quickLinkLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
