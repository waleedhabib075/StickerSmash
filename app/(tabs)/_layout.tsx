import { Slot } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  // Render child routes directly without a tab navigator so screens are full-screen.
  return <Slot />;
}
