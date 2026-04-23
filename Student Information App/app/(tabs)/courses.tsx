import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CourseCard from '../../components/ui/CourseCard';
import { Colors, Spacing } from '../../constants/theme';

const coursesData = [
{ name: 'Data Structures & Algorithms', code: 'CS201', credits: 3, lecturer: 'Green Sandag', color: '#2563EB' },
{ name: 'Object Oriented Programming', code: 'CS202', credits: 3, lecturer: 'Green Mandias', color: '#7C3AED' },
{ name: 'Database Systems', code: 'CS301', credits: 3, lecturer: 'George Tangka', color: '#059669' },
{ name: 'Computer Networks', code: 'CS303', credits: 3, lecturer: 'Raissa Camilla', color: '#DC2626' },
{ name: 'Software Engineering', code: 'CS304', credits: 3, lecturer: 'Green Sandag', color: '#0891B2' },
{ name: 'Calculus II', code: 'MA201', credits: 3, lecturer: 'George Tangka', color: '#D97706' },
{ name: 'English for IT', code: 'EN201', credits: 2, lecturer: 'Raissa Camilla', color: '#6D28D9' },
];
export default function CoursesScreen() {
  const totalCredits = coursesData.reduce((sum, c) => sum + c.credits, 0);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>My Courses</Text>
        <Text style={styles.headerSubtitle}>{coursesData.length} courses • {totalCredits} SKS</Text>
      </View>
      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {coursesData.map((course, idx) => (
          <CourseCard
            key={idx}
            name={course.name}
            code={course.code}
            credits={course.credits}
            lecturer={course.lecturer}
            color={course.color}
          />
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
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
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
  list: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
  },
});
