import { Tabs } from 'expo-router';
import React from 'react';

import { IconSymbol } from '@/components/ui/IconSymbol';

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#a2fa37',
        headerShown: true,
        headerStyle: {
          backgroundColor: '#000',
        },
        headerTitle: 'LiveScoreDemo',
        headerTitleStyle: {
          fontFamily: 'RubikGlitch',
          fontSize: 22,
          color: '#a2fa37'
        },
        tabBarStyle: {
          backgroundColor: '#000',
          borderTopColor: '#ffffff',
          borderTopWidth: 1,
        },
        sceneStyle: { backgroundColor: '#242020' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="star.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
