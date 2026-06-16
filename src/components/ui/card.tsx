import React from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';
import { Brand, Radius, Shadow } from '@/constants/theme';

export type CardProps = ViewProps & {
  variant?: 'light' | 'dark' | 'teal' | 'emergency';
  shadow?: boolean;
};

export function Card({
  variant = 'light',
  shadow = true,
  style,
  children,
  ...rest
}: CardProps) {
  return (
    <View
      style={[
        styles.base,
        shadow && Shadow.card,
        variant === 'light' && styles.light,
        variant === 'dark' && styles.dark,
        variant === 'teal' && styles.teal,
        variant === 'emergency' && styles.emergency,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.lg,
    padding: 20,
    overflow: 'hidden',
  },
  light: {
    backgroundColor: Brand.white,
    borderWidth: 1,
    borderColor: Brand.cardBorder,
  },
  dark: {
    backgroundColor: Brand.surfaceDark,
  },
  teal: {
    backgroundColor: Brand.primaryLight,
  },
  emergency: {
    backgroundColor: Brand.emergencyBg,
  },
});
