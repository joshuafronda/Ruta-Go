import React from 'react';
import { View } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';

interface ScreenWrapperProps {
  children: React.ReactNode;
}

export default function ScreenWrapper({ children }: ScreenWrapperProps) {
  return (
    <View className="flex-1 bg-transparent">
      {children}
    </View>
  );
}

export function FadeIn({ children, delay = 0, index = 0 }: { children: React.ReactNode, delay?: number, index?: number }) {
  return (
    <MotiView
      from={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'spring', delay: delay + index * 100 }}
    >
      {children}
    </MotiView>
  );
}
