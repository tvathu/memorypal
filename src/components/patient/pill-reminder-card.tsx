import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Brand, Radius } from '@/constants/theme';

type PillItem = {
  id: string;
  name: string;
  nameColor: string;
  instruction: string;
};

const PILLS: PillItem[] = [
  {
    id: '1',
    name: 'Morning Vitamins',
    nameColor: '#111827',
    instruction: 'Take 1 pill with breakfast',
  },
  {
    id: '2',
    name: 'Blue Heart Pill',
    nameColor: Brand.primary,
    instruction: 'Take 1 pill before 10 AM',
  },
  {
    id: '3',
    name: 'Calcium Supplement',
    nameColor: '#DC2626',
    instruction: 'Take 1 pill after lunch',
  },
];

export function PillReminderCard() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>💊</Text>
        <Text style={styles.headerLabel}>Pill{'\n'}Reminders</Text>
      </View>

      {/* Pill list */}
      {PILLS.map((pill) => (
        <Pressable
          key={pill.id}
          style={styles.pillRow}
          onPress={() => toggle(pill.id)}
        >
          <View
            style={[
              styles.checkbox,
              checked[pill.id] && styles.checkboxChecked,
            ]}
          >
            {checked[pill.id] && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <View style={styles.pillInfo}>
            <Text style={[styles.pillName, { color: pill.nameColor }]}>
              {pill.name}
            </Text>
            <Text style={styles.pillInstruction}>{pill.instruction}</Text>
          </View>
        </Pressable>
      ))}

      {/* Next dose */}
      <Text style={styles.nextDose}>Next dose at 12:30 PM</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  header: {
    backgroundColor: Brand.primaryLight,
    borderRadius: Radius.lg,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIcon: {
    fontSize: 24,
    backgroundColor: Brand.white,
    width: 44,
    height: 44,
    borderRadius: 12,
    textAlign: 'center',
    lineHeight: 44,
    overflow: 'hidden',
  },
  headerLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: Brand.primary,
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: Brand.white,
    borderRadius: Radius.lg,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 6,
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
    fontSize: 14,
    color: Brand.white,
    fontWeight: '700',
  },
  pillInfo: {
    flex: 1,
  },
  pillName: {
    fontSize: 15,
    fontWeight: '700',
  },
  pillInstruction: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  nextDose: {
    fontSize: 13,
    color: Brand.primary,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 4,
  },
});
