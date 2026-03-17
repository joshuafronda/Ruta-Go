import React from 'react';
import { View, ViewProps } from 'react-native';
import { BlurView } from 'expo-blur';

interface GlassPanelProps extends ViewProps {
  children: React.ReactNode;
  intensity?: number;
  className?: string;
  contentContainerClassName?: string;
}

export default function GlassPanel({ children, intensity = 40, className = '', contentContainerClassName = 'p-5', ...props }: GlassPanelProps) {
  return (
    <View className={`rounded-3xl overflow-hidden border border-white/10 ${className}`} {...props}>
      <BlurView intensity={intensity} tint="dark" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
      <View className={`z-10 ${contentContainerClassName} bg-white/5`}>
        {children}
      </View>
    </View>
  );
}
