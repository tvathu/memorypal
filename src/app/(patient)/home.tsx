import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { GreetingCard } from '@/components/patient/greeting-card';
import { AIChatCard } from '@/components/patient/ai-chat-card';
import { PillReminderCard } from '@/components/patient/pill-reminder-card';
import { Brand, Radius, Shadow } from '@/constants/theme';

export default function PatientHomeScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>MemoryPal</Text>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarEmoji}>👤</Text>
          </View>
        </View>

        {/* Cards */}
        <GreetingCard />
        <AIChatCard />
        <PillReminderCard />
        <Pressable style={[styles.identifyButton, Shadow.card]} onPress={() => router.push('/(patient)/camera')}>
          <Text style={styles.identifyText}>Identify Person</Text>
        </Pressable>

        {/* Get Help Now */}
        <Pressable style={[styles.helpButton, Shadow.card]}>
          <Text style={styles.helpIcon}>✱</Text>
          <Text style={styles.helpText}>Get Help Now</Text>
        </Pressable>

        {/* Go Home */}
        <Pressable style={[styles.goHomeButton, Shadow.card]} onPress={() => router.replace('/(auth)/welcome')}>
          <Text style={styles.goHomeIcon}>🏠</Text>
          <Text style={styles.goHomeText}>Go Home</Text>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Brand.primary,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Brand.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Brand.primary,
  },
  avatarEmoji: {
    fontSize: 20,
  },

  // Get Help Now
  helpButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Brand.emergencyBg,
    borderRadius: Radius.xl,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  helpIcon: {
    fontSize: 20,
    color: Brand.emergency,
  },
  helpText: {
    fontSize: 18,
    fontWeight: '700',
    color: Brand.emergency,
  },
  // Identify Person Button
  identifyButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Brand.primary,
    borderRadius: Radius.xl,
    paddingVertical: 14,
  },
  identifyText: {
    fontSize: 16,
    fontWeight: '600',
    color: Brand.white,
  },


  // Go Home
  goHomeButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Brand.surfaceDark,
    borderRadius: Radius.xl,
    paddingVertical: 18,
  },
  goHomeIcon: {
    fontSize: 20,
  },
  goHomeText: {
    fontSize: 18,
    fontWeight: '700',
    color: Brand.white,
  },
});
