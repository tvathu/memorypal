import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Brand, Radius, Shadow } from '@/constants/theme';

export default function SafetyScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.hamburger}>☰</Text>
            <Text style={styles.headerTitle}>MemoryPal</Text>
          </View>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👨‍⚕️</Text>
          </View>
        </View>

        {/* Status pill */}
        <View style={[styles.statusPill, Shadow.card]}>
          <View style={styles.statusLeft}>
            <View style={styles.statusDot} />
            <Text style={styles.statusBold}>Patient is{'\n'}Safe</Text>
          </View>
          <View style={styles.statusDivider} />
          <Text style={styles.statusTime}>Last updated: Just{'\n'}now</Text>
        </View>

        {/* Map placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Text style={styles.mapLabel}>🗺️ india </Text>
            {/* Patient avatar on map */}
            <View style={styles.mapAvatarWrap}>
              <View style={styles.mapAvatar}>
                <Text style={styles.mapAvatarEmoji}>👩</Text>
              </View>
              <Text style={styles.mapAvatarName}>abhirami</Text>
            </View>
          </View>

          {/* Zoom controls */}
          <View style={styles.zoomControls}>
            <Pressable style={styles.zoomButton}>
              <Text style={styles.zoomText}>+</Text>
            </Pressable>
            <Pressable style={styles.zoomButton}>
              <Text style={styles.zoomText}>−</Text>
            </Pressable>
            <Pressable style={styles.zoomButton}>
              <Text style={styles.zoomText}>⊙</Text>
            </Pressable>
          </View>
        </View>

        {/* Current Location */}
        <View style={styles.locationSection}>
          <View style={styles.dragHandle} />
          <Text style={styles.locationTitle}>Current Location</Text>
          <Text style={styles.locationAddress}>
            Ramougi Film City, Hyderabad{'\n'}Telangana, India
          </Text>

          {/* Battery badge */}
          <View style={styles.batteryBadge}>
            <Text style={styles.batteryIcon}>🔋</Text>
            <Text style={styles.batteryText}>82% Battery</Text>
          </View>
        </View>

        {/* Call Patient Button */}
        <Pressable style={[styles.callButton, Shadow.card]}>
          <Text style={styles.callIcon}>📞</Text>
          <Text style={styles.callText}>Call Patient</Text>
        </Pressable>

        {/* Safe Zone Button */}
        <Pressable style={[styles.safeZoneButton, Shadow.card]}>
          <Text style={styles.safeZoneIcon}>🏠</Text>
          <Text style={styles.safeZoneText}>Set Safe Zone</Text>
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
    paddingVertical: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hamburger: {
    fontSize: 22,
    color: '#374151',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: Brand.primary,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Brand.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Brand.primary,
  },
  avatarEmoji: {
    fontSize: 22,
  },

  // Status Pill
  statusPill: {
    flexDirection: 'row',
    backgroundColor: Brand.white,
    borderRadius: Radius.xl,
    paddingHorizontal: 20,
    paddingVertical: 14,
    alignItems: 'center',
  },
  statusLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Brand.success,
  },
  statusBold: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  statusDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 14,
  },
  statusTime: {
    fontSize: 13,
    color: '#6B7280',
  },

  // Map
  mapContainer: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  mapPlaceholder: {
    height: 280,
    backgroundColor: '#C3E0DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapLabel: {
    fontSize: 18,
    color: '#4B5563',
    fontWeight: '600',
    position: 'absolute',
    top: 20,
    left: 20,
  },
  mapAvatarWrap: {
    alignItems: 'center',
    gap: 4,
  },
  mapAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Brand.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Brand.primary,
  },
  mapAvatarEmoji: {
    fontSize: 28,
  },
  mapAvatarName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  zoomControls: {
    position: 'absolute',
    right: 12,
    top: '30%',
    gap: 6,
  },
  zoomButton: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: Brand.white,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadow.card,
  },
  zoomText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
  },

  // Location Section
  locationSection: {
    backgroundColor: Brand.white,
    borderRadius: Radius.xl,
    padding: 24,
    alignItems: 'flex-start',
    ...Shadow.card,
  },
  dragHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1D5DB',
    alignSelf: 'center',
    marginBottom: 20,
  },
  locationTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
  },
  locationAddress: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
    marginBottom: 16,
  },
  batteryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#E0F7E0',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.full,
  },
  batteryIcon: {
    fontSize: 16,
  },
  batteryText: {
    fontSize: 14,
    fontWeight: '600',
    color: Brand.success,
  },

  // Buttons
  callButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Brand.surfaceDark,
    borderRadius: Radius.xl,
    paddingVertical: 18,
  },
  callIcon: {
    fontSize: 20,
  },
  callText: {
    fontSize: 18,
    fontWeight: '700',
    color: Brand.white,
  },
  safeZoneButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Brand.primaryLight,
    borderRadius: Radius.xl,
    paddingVertical: 18,
  },
  safeZoneIcon: {
    fontSize: 20,
  },
  safeZoneText: {
    fontSize: 18,
    fontWeight: '700',
    color: Brand.primary,
  },
});
