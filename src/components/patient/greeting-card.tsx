import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Brand, Radius } from '@/constants/theme';

export function GreetingCard() {
  const today = new Date();
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayName = days[today.getDay()];
  const monthName = months[today.getMonth()];
  const dayNum = today.getDate();

  return (
    <View style={styles.card}>
      <Text style={styles.greeting}>Hello, Friend.</Text>
      <Text style={styles.date}>
        Today is <Text style={styles.dateBold}>{dayName}, {monthName} {dayNum}</Text>
      </Text>
      <Text style={styles.subtitle}>
        Everything you need is right here{'\n'}below.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Brand.primaryLight,
    borderRadius: Radius.xl,
    padding: 24,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  date: {
    fontSize: 15,
    color: '#374151',
    marginBottom: 8,
  },
  dateBold: {
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  subtitle: {
    fontSize: 14,
    color: '#4B5563',
    lineHeight: 21,
  },
});
