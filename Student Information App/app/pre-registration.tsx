import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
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
 
// Ini data dummy karena blum ada API, nanti tinggal ganti dgn backend
const availableCourses = [
  { name: 'Artificial Intelligence', code: 'CS401', credits: 3, lecturer: 'Green Sandag' },
  { name: 'Mobile App Development', code: 'CS402', credits: 3, lecturer: 'Argha Silitonga' },
  { name: 'Information System Security', code: 'CS403', credits: 3, lecturer: 'Jimmy Moejahedi' },
  { name: 'Machine Learning', code: 'CS404', credits: 3, lecturer: 'Argha Silitonga' },
  { name: 'Cyber Security', code: 'CS405', credits: 3, lecturer: 'Wilsen Mokodaseer' },
  { name: 'Statistics', code: 'MA301', credits: 2, lecturer: 'Raissa Maringka' },
  { name: 'Bahasa Indonesia', code: 'LN301', credits: 2, lecturer: 'Edson Yehuda' },
  { name: 'Digital Image Processing', code: 'CS406', credits: 3, lecturer: 'Prof. Nakamura' },
];

export default function PreRegistrationScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const toggleCourse = (idx: number) => {
    const newSet = new Set(selected);
    if (newSet.has(idx)) {
      newSet.delete(idx);
    } else {
      newSet.add(idx);
    }
    setSelected(newSet);
  };

  const totalCredits = Array.from(selected).reduce(
    (sum, idx) => sum + availableCourses[idx].credits,
    0
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pre-Registration</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.infoRow}>
        <Ionicons name="information-circle-outline" size={18} color={Colors.primaryLight} />
        <Text style={styles.infoText}>Select courses for the next semester (max 24 SKS)</Text>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {availableCourses.map((course, idx) => {
          const isSelected = selected.has(idx);
          return (
            <TouchableOpacity
              key={idx}
              style={[styles.courseRow, isSelected && styles.courseRowSelected]}
              activeOpacity={0.7}
              onPress={() => toggleCourse(idx)}
            >
              <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                {isSelected && <Ionicons name="checkmark" size={16} color={Colors.white} />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.courseName}>{course.name}</Text>
                <Text style={styles.courseCode}>{course.code} • {course.lecturer}</Text>
              </View>
              <View style={styles.creditBadge}>
                <Text style={styles.creditText}>{course.credits} SKS</Text>
              </View>
            </TouchableOpacity>
          );
        })}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom Summary */}
      <View style={styles.bottomBar}>
        <View style={styles.summaryInfo}>
          <Text style={styles.summaryLabel}>Total Credits</Text>
          <Text style={styles.summaryValue}>{totalCredits} / 24 SKS</Text>
        </View>
        <TouchableOpacity activeOpacity={0.85} style={{ flex: 1 }}>
          <LinearGradient
            colors={selected.size > 0 ? [Colors.primary, Colors.primaryLight] : ['#9CA3AF', '#9CA3AF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.submitBtn}
          >
            <Text style={styles.submitText}>Submit ({selected.size})</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.primarySoft,
  },
  infoText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '500',
  },
  list: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
  },
  courseRow: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.card,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  courseRowSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primarySoft + '40',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: Colors.border,
    marginRight: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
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
  creditBadge: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  creditText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.lg,
    ...Shadows.cardHeavy,
  },
  summaryInfo: {
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.textTertiary,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
  },
  submitBtn: {
    height: 48,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.white,
  },
});
