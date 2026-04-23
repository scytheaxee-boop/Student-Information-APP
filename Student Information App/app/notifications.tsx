import { Ionicons } from '@expo/vector-icons';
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
import NotificationItem from '../components/ui/NotificationItem';
import { Colors, Spacing } from '../constants/theme';

const notifications = [
  {
    icon: 'document-text' as const,
    title: 'New Assignment Posted',
    description: 'Data Structures: Binary Tree implementation due March 18',
    time: '2 hours ago',
    color: '#D97706',
    unread: true,
  },
  {
    icon: 'wallet' as const,
    title: 'Payment Reminder',
    description: 'Tuition payment for Spring semester is due on March 20',
    time: '5 hours ago',
    color: Colors.danger,
    unread: true,
  },
  {
    icon: 'calendar' as const,
    title: 'Schedule Change',
    description: 'Database Systems class moved to Room GK1-201 on Thursday',
    time: '1 day ago',
    color: '#2563EB',
    unread: true,
  },
  {
    icon: 'finger-print' as const,
    title: 'Attendance Reminder',
    description: 'Don\'t forget to check in for Object Oriented Programming class today',
    time: '1 day ago',
    color: '#7C3AED',
    unread: false,
  },
  {
    icon: 'megaphone' as const,
    title: 'Campus Announcement',
    description: 'Mid-semester exams schedule has been published. Please check your portal.',
    time: '2 days ago',
    color: '#059669',
    unread: false,
  },
  {
    icon: 'book' as const,
    title: 'New Material Uploaded',
    description: 'Computer Networks: Chapter 5 - Transport Layer slides available',
    time: '3 days ago',
    color: '#0891B2',
    unread: false,
  },
  {
    icon: 'chatbubble' as const,
    title: 'Discussion Reply',
    description: 'Prof. Davis replied to your question in Software Engineering forum',
    time: '4 days ago',
    color: '#6D28D9',
    unread: false,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>{unreadCount}</Text>
        </View>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {notifications.map((item, idx) => (
          <NotificationItem
            key={idx}
            icon={item.icon}
            title={item.title}
            description={item.description}
            time={item.time}
            color={item.color}
            unread={item.unread}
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
  unreadBadge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 999,
  },
  unreadText: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.white,
  },
  list: {
    flex: 1,
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
  },
});
