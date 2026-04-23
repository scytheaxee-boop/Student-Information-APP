import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { BorderRadius, Colors, Shadows, Spacing } from '../constants/theme';

export default function DigitalIDScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.headerBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Digital Student ID</Text>
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.center}>
        {/* ID Card */}
        <LinearGradient
          colors={[Colors.primary, Colors.primaryLight]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.idCard}
        >
          {/* University Header */}
          <View style={styles.uniHeader}>
            <View style={styles.uniLogo}>
              <Ionicons name="school" size={20} color={Colors.primary} />
            </View>
            <View>
              <Text style={styles.uniName}>Universitas Klabat</Text>
              <Text style={styles.uniLabel}>STUDENT IDENTITY CARD</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Student Info */}
          <View style={styles.studentSection}>
            <View style={styles.photoContainer}>
              <View style={styles.photo}>
                {/*Placeholder for foto mahasiswa, nnti gnti dengan Image component kalau sudah ada foto yang diupload */}
                <Text style={styles.photoText}>JD</Text>
              </View>
            </View>
            <View style={styles.infoSection}>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Name</Text>
                <Text style={styles.infoValue}>Rau, Jayden Bradley Lie</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Student ID</Text>
                <Text style={styles.infoValue}>105022320002</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Faculty</Text>
                <Text style={styles.infoValue}>Computer Science</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Major</Text>
                <Text style={styles.infoValue}>Informatics</Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* QR Code */}
          <View style={styles.qrSection}>
            <View style={styles.qrCode}>
              <Ionicons name="qr-code" size={80} color={Colors.textPrimary} />
            </View>
            <Text style={styles.qrHint}>Scan for verification</Text>
          </View>
        </LinearGradient>

        {/* Valid Info */}
        <View style={styles.validCard}>
          <Ionicons name="shield-checkmark" size={20} color={Colors.success} />
          <View>
            <Text style={styles.validTitle}>Card Status: Active</Text>
            <Text style={styles.validSub}>Valid until Aug 2026</Text>
          </View>
        </View>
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
  center: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xxxl,
  },
  idCard: {
    width: '100%',
    borderRadius: BorderRadius.xxl,
    padding: Spacing.xxl,
    ...Shadows.cardHeavy,
  },
  uniHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  uniLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uniName: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
  uniLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 1.5,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: Spacing.lg,
  },
  studentSection: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  photoContainer: {
    alignItems: 'center',
  },
  photo: {
    width: 72,
    height: 90,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
  },
  infoSection: {
    flex: 1,
    gap: Spacing.sm,
  },
  infoRow: {},
  infoLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.6)',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  qrSection: {
    alignItems: 'center',
  },
  qrCode: {
    width: 110,
    height: 110,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  qrHint: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '500',
  },
  validCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginTop: Spacing.xl,
    width: '100%',
    ...Shadows.card,
  },
  validTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.success,
  },
  validSub: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
});
