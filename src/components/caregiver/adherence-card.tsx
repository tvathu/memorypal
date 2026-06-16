import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/card';
import { Brand, Radius } from '@/constants/theme';

export function AdherenceCard() {
  const percentage = 85;
  // We draw a simple circular progress using nested Views since react-native-svg may not be available.
  return (
    <Card variant="light" style={styles.card}>
      <View style={styles.row}>
        {/* Circular progress ring placeholder */}
        <View style={styles.ringOuter}>
          <View style={styles.ringInner}>
            <Text style={styles.percentText}>{percentage}%</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.stats}>
          <Text style={styles.title}>Weekly{'\n'}Adherence</Text>
          <Text style={styles.detail}>
            Clara has missed 0{'\n'}doses this week.
          </Text>
          <Text style={styles.change}>
            Engagement is up{'\n'}12% from last month.
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    backgroundColor: '#EFF9F6',
    borderColor: '#C6EDDE',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  ringOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: Brand.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ringInner: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentText: {
    fontSize: 22,
    fontWeight: '800',
    color: Brand.primary,
  },
  stats: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  detail: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  change: {
    fontSize: 12,
    color: Brand.primary,
    marginTop: 4,
    lineHeight: 17,
  },
});
