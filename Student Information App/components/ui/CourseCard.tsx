import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Shadows, Spacing } from '../../constants/theme';

interface CourseCardProps {
  name: string;
  code: string;
  credits: number;
  lecturer: string;
  color?: string;
}

export default function CourseCard({ name, code, credits, lecturer, color = Colors.primary }: CourseCardProps) {
  return (
    <View style={styles.card}>
      <View style={[styles.accent, { backgroundColor: color }]} />
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.code}>{code}</Text>
          <View style={styles.creditBadge}>
            <Text style={styles.creditText}>{credits} SKS</Text>
          </View>
        </View>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.lecturerRow}>
          <Ionicons name="person-outline" size={14} color={Colors.textTertiary} />
          <Text style={styles.lecturer}>{lecturer}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    overflow: 'hidden',
    ...Shadows.card,
  },
  accent: {
    width: 5,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  code: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  creditBadge: {
    backgroundColor: Colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  creditText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  lecturerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  lecturer: {
    fontSize: 13,
    color: Colors.textTertiary,
  },
});
