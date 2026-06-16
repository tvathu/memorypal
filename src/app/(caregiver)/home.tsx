import React from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { PatientStatusCard } from '@/components/caregiver/patient-status-card';
import { MedicationCard } from '@/components/caregiver/medication-card';
import { EmergencyModeCard } from '@/components/caregiver/emergency-mode-card';
import { MessagesCard } from '@/components/caregiver/messages-card';
import { AdherenceCard } from '@/components/caregiver/adherence-card';
import { AppointmentsCard } from '@/components/caregiver/appointments-card';
import { Brand, Shadow, Radius } from '@/constants/theme';

function CaregiverHomeScreen() {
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

        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetingTitle}>Good Morning, sukithaa</Text>
          <Text style={styles.greetingSubtitle}>
            Here is an update on abhirami's status.
          </Text>
        </View>

        {/* Cards */}
        <PatientStatusCard />
        <MedicationCard />
        <EmergencyModeCard />
        <MessagesCard />
        <AdherenceCard />
        <AppointmentsCard />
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
    marginTop: 12,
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
  greeting: {
    marginBottom: 4,
  },
  greetingTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  greetingSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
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

export default CaregiverHomeScreen;
