import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/card';
import { Brand, Radius } from '@/constants/theme';

export function AIChatCard() {
  return (
    <Pressable>
      <Card variant="light" style={styles.card}>
        <View style={styles.row}>
          {/* Avatar */}
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>🧑‍💼</Text>
            <View style={styles.onlineDot} />
          </View>

          {/* Text */}
          <View style={styles.textWrap}>
            <Text style={styles.label}>Talk to me</Text>
            <Text style={styles.name}>Chat with Athul</Text>
            <Text style={styles.status}>
              Athul is online{'\n'}and ready to{'\n'}help.
            </Text>
          </View>

          {/* Chevron */}
          <Text style={styles.chevron}>›</Text>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  avatarEmoji: {
    fontSize: 32,
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Brand.success,
    borderWidth: 2,
    borderColor: Brand.white,
  },
  textWrap: {
    flex: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: Brand.primary,
    marginBottom: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 2,
  },
  status: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  chevron: {
    fontSize: 28,
    color: '#D1D5DB',
    fontWeight: '300',
  },
});
