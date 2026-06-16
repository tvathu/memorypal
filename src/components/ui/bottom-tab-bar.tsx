import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Brand, Radius } from '@/constants/theme';
import { router } from 'expo-router';

export type TabItem = {
  name: string;
  label: string;
  icon: string;
  activeIcon: string;
};

type BottomTabBarProps = {
  tabs: TabItem[];
  activeTab: string;
  onTabPress: (name: string) => void;
};

export function BottomTabBar({ tabs, activeTab, onTabPress }: BottomTabBarProps) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.name;
        return (
          <Pressable
            key={tab.name}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => router.replace(`/${tab.name}`)}
          >
            <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
              <Text style={[styles.icon, isActive && styles.iconActive]}>
                {isActive ? tab.activeIcon : tab.icon}
              </Text>
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Brand.white,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingBottom: 20,
    paddingTop: 8,
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconWrap: {
    width: 44,
    height: 32,
    borderRadius: Radius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapActive: {
    backgroundColor: Brand.primaryLight,
  },
  icon: {
    fontSize: 20,
  },
  iconActive: {
    fontSize: 20,
  },
  label: {
    fontSize: 11,
    fontWeight: '500',
    color: '#9CA3AF',
  },
  labelActive: {
    color: Brand.primary,
    fontWeight: '600',
  },
  tabActive: {
    backgroundColor: Brand.primaryLight,
    borderRadius: Radius.lg,
  },
});
