import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Brand, Radius } from '@/constants/theme';

type MedItem = {
  id: string;
  time: string;
  name: string;
  dosage: string;
  instruction: string;
  nameColor: string;
};

const MEDICATIONS: MedItem[] = [
  {
    id: '1',
    time: '8:00 AM',
    name: 'Morning Vitamins',
    dosage: '1 tablet',
    instruction: 'Take with breakfast',
    nameColor: '#111827',
  },
  {
    id: '2',
    time: '9:30 AM',
    name: 'Blue Heart Pill',
    dosage: '1 tablet',
    instruction: 'Take before 10 AM',
    nameColor: Brand.primary,
  },
  {
    id: '3',
    time: '12:30 PM',
    name: 'Calcium Supplement',
    dosage: '1 tablet',
    instruction: 'Take after lunch',
    nameColor: '#DC2626',
  },
  {
    id: '4',
    time: '2:00 PM',
    name: 'Donepezil',
    dosage: '10mg',
    instruction: 'Take with water',
    nameColor: '#7C3AED',
  },
  {
    id: '5',
    time: '8:00 PM',
    name: 'Evening Multivitamin',
    dosage: '1 tablet',
    instruction: 'Take with dinner',
    nameColor: '#F59E0B',
  },
];

export default function PatientRemindersScreen() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checked).filter(Boolean).length;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Today's Reminders</Text>
          <Text style={styles.headerCount}>
            {completedCount}/{MEDICATIONS.length} done
          </Text>
        </View>

        {/* Progress */}
        <View style={styles.progressBarBg}>
          <View
            style={[
              styles.progressBarFill,
              { width: `${(completedCount / MEDICATIONS.length) * 100}%` },
            ]}
          />
        </View>

        {/* Medication list */}
        {MEDICATIONS.map((med) => (
          <Pressable
            key={med.id}
            style={[
              styles.medRow,
              checked[med.id] && styles.medRowChecked,
            ]}
            onPress={() => toggle(med.id)}
          >
            <View style={styles.medLeft}>
              <View
                style={[
                  styles.checkbox,
                  checked[med.id] && styles.checkboxChecked,
                ]}
              >
                {checked[med.id] && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <View>
                <Text
                  style={[
                    styles.medName,
                    { color: med.nameColor },
                    checked[med.id] && styles.medNameChecked,
                  ]}
                >
                  {med.name}
                </Text>
                <Text style={styles.medDetail}>
                  {med.dosage} — {med.instruction}
                </Text>
              </View>
            </View>
            <Text style={styles.medTime}>{med.time}</Text>
          </Pressable>
        ))}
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
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },
  headerCount: {
    fontSize: 14,
    fontWeight: '600',
    color: Brand.primary,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: 8,
    backgroundColor: Brand.primary,
    borderRadius: 4,
  },
  medRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  medRowChecked: {
    backgroundColor: '#F0FAF9',
    borderColor: Brand.primaryLight,
  },
  medLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    flex: 1,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: Brand.primary,
    borderColor: Brand.primary,
  },
  checkmark: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  medName: {
    fontSize: 16,
    fontWeight: '700',
  },
  medNameChecked: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  medDetail: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  medTime: {
    fontSize: 13,
    fontWeight: '600',
    color: '#9CA3AF',
  },
});
