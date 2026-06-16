import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/card';
import { Brand, Radius } from '@/constants/theme';

export function PatientStatusCard() {
  return (
    <Card variant="light" style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.statusRow}>
          <View style={styles.statusDot} />
          <Text style={styles.statusLabel}>PATIENT STATUS</Text>
        </View>
        <View style={styles.pingButton}>
          <Text style={styles.pingIcon}>📡</Text>
          <Text style={styles.pingText}>Ping Device</Text>
        </View>
      </View>
      <Text style={styles.statusText}>Safe at Home</Text>

      {/* Map placeholder */}
      <View style={styles.mapContainer}>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapEmoji}>🗺️</Text>
          <View style={styles.mapPin}>
            <Text style={styles.mapPinEmoji}>📍</Text>
          </View>
        </View>
        <View style={styles.lastSeen}>
          <Text style={styles.lastSeenText}>Last seen: 4 mins ago</Text>
          <Text style={styles.lastSeenAddress}>124 Willow Lane, Seattle</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Brand.success,
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#374151',
    letterSpacing: 0.5,
  },
  pingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Brand.primary,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radius.full,
  },
  pingIcon: {
    fontSize: 12,
  },
  pingText: {
    fontSize: 12,
    fontWeight: '600',
    color: Brand.white,
  },
  statusText: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 12,
  },
  mapContainer: {
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    height: 160,
    backgroundColor: '#D1E8E4',
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mapEmoji: {
    fontSize: 48,
    opacity: 0.3,
  },
  mapPin: {
    position: 'absolute',
    top: '40%',
    left: '45%',
  },
  mapPinEmoji: {
    fontSize: 32,
  },
  lastSeen: {
    backgroundColor: 'rgba(0,0,0,0.65)',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomLeftRadius: Radius.md,
    borderBottomRightRadius: Radius.md,
  },
  lastSeenText: {
    color: Brand.white,
    fontSize: 12,
    fontWeight: '600',
  },
  lastSeenAddress: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
  },
});
