import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Brand, Radius } from '@/constants/theme';

export function MedicationCard() {
  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>💊</Text>
        <Text style={styles.headerLabel}>NEXT MEDICATION</Text>
      </View>

      {/* Time */}
      <Text style={styles.time}>2:00 PM</Text>

      {/* Drug Name */}
      <Text style={styles.drugName}>Donepezil (10mg)</Text>

      {/* Instructions */}
      <Text style={styles.instructions}>1 Tablet with water</Text>

      {/* Reminder sent */}
      <View style={styles.reminderRow}>
        <Text style={styles.reminderIcon}>📱</Text>
        <Text style={styles.reminderText}>Reminder sent to Clara's tablet</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Brand.surfaceDark,
    borderRadius: Radius.lg,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  headerIcon: {
    fontSize: 16,
  },
  headerLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Brand.primaryLight,
    letterSpacing: 0.5,
  },
  time: {
    fontSize: 18,
    fontWeight: '700',
    color: Brand.white,
    marginBottom: 4,
  },
  drugName: {
    fontSize: 20,
    fontWeight: '700',
    color: Brand.white,
    marginBottom: 4,
  },
  instructions: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 16,
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: Radius.md,
  },
  reminderIcon: {
    fontSize: 14,
  },
  reminderText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },
});
