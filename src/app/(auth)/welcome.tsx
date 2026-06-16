import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Brand, Radius, Shadow, Spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appName}>MemoryPal</Text>
          <Text style={styles.tagline}>
            Your reliable digital handrail for clarity and{'\n'}safety, every step of the way.
          </Text>
        </View>

        {/* Patient Card */}
        <Pressable
          style={({ pressed }) => [
            styles.patientCard,
            Shadow.card,
            pressed && styles.cardPressed,
          ]}
          onPress={() => router.replace('/(patient)/home')}
        >
          {/* Heart Icon */}
          <View style={styles.iconCircleTeal}>
            <Text style={styles.iconEmoji}>💚</Text>
          </View>
          <Text style={styles.cardTitle}>I am a Patient</Text>
          <Text style={styles.cardDescription}>
            Simple icons and clear reminders to{'\n'}help you through your day with{'\n'}confidence.
          </Text>
          <View style={styles.cardAction}>
            <Text style={styles.cardActionText}>Enter Home</Text>
            <Text style={styles.chevron}>›</Text>
          </View>
        </Pressable>

        {/* Caregiver Card */}
        <Pressable
          style={({ pressed }) => [
            styles.caregiverCard,
            Shadow.strong,
            pressed && styles.cardPressed,
          ]}
          onPress={() => router.replace('/(caregiver)/home')}
        >
          {/* Medical Icon */}
          <View style={styles.iconCircleDark}>
            <Text style={styles.iconEmojiWhite}>🏥</Text>
          </View>
          <Text style={styles.cardTitleLight}>I am a Caregiver</Text>
          <Text style={styles.cardDescriptionLight}>
            Manage schedules, track safety,{'\n'}and provide support from{'\n'}anywhere.
          </Text>
          <View style={styles.cardAction}>
            <Text style={styles.cardActionTextLight}>Dashboard Access</Text>
            <Text style={styles.chevronLight}>⊙</Text>
          </View>
        </Pressable>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerItem}>
            <Text style={styles.footerIcon}>❓</Text>
            <Text style={styles.footerText}>Need Help?</Text>
          </View>
          <View style={styles.footerItem}>
            <Text style={styles.footerIcon}>⚙️</Text>
            <Text style={styles.footerText}>Accessibility Settings</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F9F9',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 8,
  },
  appName: {
    fontSize: 22,
    fontWeight: '700',
    color: Brand.primary,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },

  // Patient Card
  patientCard: {
    width: '100%',
    backgroundColor: Brand.white,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  iconCircleTeal: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#CCEDEC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconEmoji: {
    fontSize: 32,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 12,
  },
  cardDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 16,
  },
  cardAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cardActionText: {
    fontSize: 16,
    fontWeight: '600',
    color: Brand.primary,
  },
  chevron: {
    fontSize: 22,
    fontWeight: '600',
    color: Brand.primary,
  },

  // Caregiver Card
  caregiverCard: {
    width: '100%',
    backgroundColor: Brand.surfaceDark,
    borderRadius: Radius.xl,
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  iconCircleDark: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconEmojiWhite: {
    fontSize: 28,
  },
  cardTitleLight: {
    fontSize: 22,
    fontWeight: '700',
    color: Brand.white,
    marginBottom: 12,
  },
  cardDescriptionLight: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 16,
  },
  cardActionTextLight: {
    fontSize: 16,
    fontWeight: '600',
    color: Brand.primaryLight,
  },
  chevronLight: {
    fontSize: 18,
    color: Brand.primaryLight,
  },

  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.98 }],
  },

  // Footer
  footer: {
    alignItems: 'center',
    gap: 16,
    marginTop: 16,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  footerIcon: {
    fontSize: 18,
  },
  footerText: {
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '500',
  },
});
