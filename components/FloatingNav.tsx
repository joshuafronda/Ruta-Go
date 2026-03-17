import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

interface TabConfig {
  key: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
  label: string;
}

const tabs: TabConfig[] = [
  { key: 'home', icon: 'home-outline', activeIcon: 'home', label: 'Home' },
  { key: 'map', icon: 'compass-outline', activeIcon: 'compass', label: 'Explore' },
  { key: 'library', icon: 'library-outline', activeIcon: 'library', label: 'Library' },
  { key: 'settings', icon: 'person-outline', activeIcon: 'person', label: 'Profile' },
];

export default function FloatingNav({ activeIndex = 0, onTabChange }: { activeIndex?: number; onTabChange?: (index: number) => void }) {
  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(activeIndex * 72, { damping: 18, stiffness: 140 }) }],
  }));

  return (
    <View className="absolute bottom-6 left-5 right-5">
      <View className="rounded-3xl overflow-hidden border border-white/15">
        <BlurView intensity={80} tint="dark" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />
        <View className="bg-black/30 flex-row items-center py-2 px-2 relative">
          {/* Animated pill indicator */}
          <Animated.View
            style={[animatedIndicatorStyle, {
              position: 'absolute',
              top: 6,
              left: 8,
              width: 64,
              height: 52,
              borderRadius: 20,
              backgroundColor: 'rgba(255,255,255,0.1)',
            }]}
          />

          {tabs.map((tab, index) => {
            const isActive = activeIndex === index;
            return (
              <TouchableOpacity
                key={tab.key}
                onPress={() => onTabChange && onTabChange(index)}
                className="flex-1 items-center justify-center py-2 z-10"
              >
                <Ionicons
                  name={isActive ? tab.activeIcon : tab.icon}
                  size={22}
                  color={isActive ? 'white' : 'rgba(255,255,255,0.35)'}
                />
                <Text
                  className={`text-[10px] mt-1 font-semibold ${isActive ? 'text-white' : 'text-white/30'}`}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}
