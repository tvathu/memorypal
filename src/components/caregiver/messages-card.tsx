import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Card } from '@/components/ui/card';
import { Brand, Radius } from '@/constants/theme';

type Message = {
  id: string;
  initials: string;
  name: string;
  role: string;
  time: string;
  preview: string;
  initialsColor: string;
};

const MESSAGES: Message[] = [
  {
    id: '1',
    initials: 'C',
    name: 'Clara (Patient)',
    role: 'Patient',
    time: '10:24 AM',
    preview: '"I just finished my..."',
    initialsColor: '#D1D5DB',
  },
  {
    id: '2',
    initials: 'DR',
    name: 'Dr. Aris',
    role: 'Neurologist',
    time: 'Yesterday',
    preview: '"The latest cognitive..."',
    initialsColor: Brand.primary,
  },
];

export function MessagesCard() {
  return (
    <Card variant="light" style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerIcon}>💬</Text>
          <Text style={styles.headerLabel}>Recent Messages</Text>
        </View>
        <Pressable>
          <Text style={styles.viewAll}>View All</Text>
        </Pressable>
      </View>

      {/* Message list */}
      {MESSAGES.map((msg, index) => (
        <Pressable key={msg.id} style={styles.messageRow}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: msg.initialsColor },
            ]}
          >
            <Text style={styles.avatarText}>{msg.initials}</Text>
          </View>
          <View style={styles.messageContent}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{msg.name}</Text>
              <Text style={styles.time}>{msg.time}</Text>
            </View>
            <Text style={styles.preview} numberOfLines={1}>
              {msg.preview}
            </Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    gap: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerIcon: {
    fontSize: 16,
  },
  headerLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  viewAll: {
    fontSize: 13,
    fontWeight: '600',
    color: Brand.primary,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '700',
    color: Brand.white,
  },
  messageContent: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  time: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  preview: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  chevron: {
    fontSize: 22,
    color: '#D1D5DB',
    fontWeight: '300',
  },
});
