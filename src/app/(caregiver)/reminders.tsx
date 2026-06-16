import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Brand, Radius } from '@/constants/theme';

type Reminder = {
  id: string;
  text: string;
  createdAt: Date;
};

type Medication = {
  id: string;
  name: string;
  dosage: string;
  createdAt: Date;
};

export default function CaregiverRemindersScreen() {
  // ----- Reminders state -----
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [newReminder, setNewReminder] = useState<string>('');

  // ----- Medications state -----
  const [medications, setMedications] = useState<Medication[]>([]);
  const [newMedName, setNewMedName] = useState<string>('');
  const [newMedDosage, setNewMedDosage] = useState<string>('');

  // Add a reminder
  const addReminder = () => {
    const trimmed = newReminder.trim();
    if (!trimmed) return;
    const reminder: Reminder = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      text: trimmed,
      createdAt: new Date(),
    };
    setReminders([reminder, ...reminders]);
    setNewReminder('');
  };

  // Add a medication
  const addMedication = () => {
    const name = newMedName.trim();
    const dosage = newMedDosage.trim();
    if (!name) return;
    const med: Medication = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      name,
      dosage,
      createdAt: new Date(),
    };
    setMedications([med, ...medications]);
    setNewMedName('');
    setNewMedDosage('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ------- Reminders Section ------- */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Reminders</Text>
        </View>

        {/* Input for new reminder */}
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Add a reminder..."
            placeholderTextColor="#9CA3AF"
            style={styles.input}
            value={newReminder}
            onChangeText={setNewReminder}
            onSubmitEditing={addReminder}
          />
          <Pressable style={styles.addButton} onPress={addReminder}>
            <Text style={styles.addButtonText}>＋ Add</Text>
          </Pressable>
        </View>

        {/* Reminder list or placeholder */}
        {reminders.length === 0 ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderIcon}>⏰</Text>
            <Text style={styles.placeholderText}>
              Manage abhirami's medication reminders{`\n`}and daily schedules here.
            </Text>
          </View>
        ) : (
          reminders.map(r => (
            <View key={r.id} style={styles.reminderCard}>
              <Text style={styles.reminderText}>{r.text}</Text>
              <Text style={styles.reminderDate}>
                {r.createdAt.toLocaleDateString()} {r.createdAt.toLocaleTimeString()}
              </Text>
            </View>
          ))
        )}

        {/* ------- Medications Section ------- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.headerTitle}>Medications</Text>
        </View>

        {/* Input for new medication */}
        <View style={styles.medInputContainer}>
          <TextInput
            placeholder="Medication name"
            placeholderTextColor="#9CA3AF"
            style={[styles.input, styles.medNameInput]}
            value={newMedName}
            onChangeText={setNewMedName}
          />
          <TextInput
            placeholder="Dosage (e.g., 10mg)"
            placeholderTextColor="#9CA3AF"
            style={[styles.input, styles.medDosageInput]}
            value={newMedDosage}
            onChangeText={setNewMedDosage}
          />
          <Pressable style={styles.addButton} onPress={addMedication}>
            <Text style={styles.addButtonText}>＋ Add</Text>
          </Pressable>
        </View>

        {/* Medication list or placeholder */}
        {medications.length === 0 ? (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderIcon}>💊</Text>
            <Text style={styles.placeholderText}>
              No medications added yet. Add them above.
            </Text>
          </View>
        ) : (
          medications.map(m => (
            <View key={m.id} style={styles.reminderCard}>
              <Text style={styles.reminderText}>
                {m.name} – {m.dosage}
              </Text>
              <Text style={styles.reminderDate}>
                {m.createdAt.toLocaleDateString()} {m.createdAt.toLocaleTimeString()}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F6F9F9' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 30, gap: 16 },
  header: { paddingVertical: 16, alignItems: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#111827' },
  sectionHeader: { marginTop: 24, alignItems: 'center' },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 16,
  },
  placeholderIcon: { fontSize: 48, color: Brand.primary },
  placeholderText: { fontSize: 15, color: '#6B7280', textAlign: 'center', lineHeight: 22 },
  inputContainer: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  medInputContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    backgroundColor: Brand.white,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    color: '#111827',
  },
  medNameInput: { flexBasis: '48%' },
  medDosageInput: { flexBasis: '48%' },
  addButton: {
    backgroundColor: Brand.primary,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  addButtonText: { color: Brand.white, fontSize: 16, fontWeight: '600' },
  reminderCard: {
    backgroundColor: Brand.white,
    borderRadius: Radius.lg,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 8,
  },
  reminderText: { fontSize: 16, color: '#111827', marginBottom: 4 },
  reminderDate: { fontSize: 12, color: '#6B7280' },
});
