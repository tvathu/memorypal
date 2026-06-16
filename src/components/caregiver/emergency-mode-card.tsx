import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Brand, Radius } from '@/constants/theme';

export function EmergencyModeCard() {
  const [enabled, setEnabled] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.left}>
          <View style={styles.iconCircle}>
            <Text style={styles.icon}>🔴</Text>
          </View>
          <View>
            <Text style={styles.title}>Emergency Mode</Text>
            <Text style={styles.subtitle}>Trigger alerts instantly</Text>
          </View>
        </View>
        <Pressable
          onPress={() => setEnabled(!enabled)}
          style={[styles.toggle, enabled && styles.toggleActive]}
        >
          <View style={[styles.toggleKnob, enabled && styles.toggleKnobActive]} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Brand.emergencyBg,
    borderRadius: Radius.lg,
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(239,68,68,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 18,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  toggle: {
    width: 52,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#D1D5DB',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleActive: {
    backgroundColor: Brand.primary,
  },
  toggleKnob: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Brand.white,
  },
  toggleKnobActive: {
    alignSelf: 'flex-end',
  },
});
