import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Brand, Radius, Shadow } from '@/constants/theme';

export default function PatientSafetyScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Safety</Text>
          <Text style={styles.headerIcon}>📍</Text>
        </View>

        {/* Status */}
        <View style={[styles.statusCard, Shadow.card]}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>You are safe at home</Text>
        </View>

        {/* Location */}
        <View style={[styles.locationCard, Shadow.card]}>
          <Text style={styles.locationLabel}>Your Location</Text>
          <Text style={styles.locationAddress}>
            Ramougi film city{'\n'}hydrabad, india{'\n'} Telangana - 500001
          </Text>
        </View>

        {/* Emergency Call */}
        <Pressable style={[styles.emergencyButton, Shadow.card]}>
          <Text style={styles.emergencyIcon}>🚨</Text>
          <Text style={styles.emergencyText}>Call for Help</Text>
        </Pressable>

        {/* Contact Caregiver */}
        <Pressable style={[styles.caregiverButton, Shadow.card]}>
          <Text style={styles.caregiverIcon}>📞</Text>
          <Text style={styles.caregiverText}>Call My Caregiver</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F6F9F9',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  headerIcon: {
    fontSize: 24,
  },

  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#E0FFF5',
    borderRadius: Radius.xl,
    padding: 20,
  },
  statusDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Brand.success,
  },
  statusText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#065F46',
  },

  locationCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
  },
  locationAddress: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 26,
  },

  emergencyButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Brand.emergency,
    borderRadius: Radius.xl,
    paddingVertical: 20,
  },
  emergencyIcon: {
    fontSize: 22,
  },
  emergencyText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  caregiverButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Brand.primary,
    borderRadius: Radius.xl,
    paddingVertical: 18,
  },
  caregiverIcon: {
    fontSize: 20,
  },
  caregiverText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
