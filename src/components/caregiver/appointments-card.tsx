import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/card';
import { Brand, Radius } from '@/constants/theme';

export function AppointmentsCard() {
  return (
    <Card variant="light" style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Upcoming{'\n'}Appointments</Text>
        <Text style={styles.calendarIcon}>📅</Text>
      </View>

      {/* Appointment Item */}
      <View style={styles.appointmentRow}>
        <View style={styles.accentBar} />
        <View>
          <Text style={styles.appointmentTitle}>Physical Therapy</Text>
          <Text style={styles.appointmentTime}>Tomorrow, 10:00 AM • Home Visit</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  calendarIcon: {
    fontSize: 24,
  },
  appointmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FAFA',
    borderRadius: Radius.md,
    padding: 14,
    gap: 12,
  },
  accentBar: {
    width: 4,
    height: 36,
    borderRadius: 2,
    backgroundColor: Brand.primary,
  },
  appointmentTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  appointmentTime: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
});
