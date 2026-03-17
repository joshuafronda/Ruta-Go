import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
  withSequence,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

interface AnimatedBackgroundProps {
  variant?: 'default' | 'auth';
}

export default function AnimatedBackground({ variant = 'default' }: AnimatedBackgroundProps) {
  const scale1 = useSharedValue(1);
  const translateY1 = useSharedValue(0);
  const translateX1 = useSharedValue(0);

  const scale2 = useSharedValue(1);
  const translateY2 = useSharedValue(0);

  const scale3 = useSharedValue(1);
  const translateX3 = useSharedValue(0);

  useEffect(() => {
    // Orb 1 – Blue (top-left)
    scale1.value = withRepeat(
      withSequence(
        withTiming(1.3, { duration: 7000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.9, { duration: 7000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, true
    );
    translateY1.value = withRepeat(
      withSequence(
        withTiming(-60, { duration: 9000, easing: Easing.inOut(Easing.ease) }),
        withTiming(40, { duration: 9000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, true
    );
    translateX1.value = withRepeat(
      withSequence(
        withTiming(30, { duration: 11000, easing: Easing.inOut(Easing.ease) }),
        withTiming(-20, { duration: 11000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, true
    );

    // Orb 2 – Purple (bottom-right)
    scale2.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 8000, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, true
    );
    translateY2.value = withRepeat(
      withSequence(
        withTiming(-80, { duration: 10000, easing: Easing.inOut(Easing.ease) }),
        withTiming(50, { duration: 10000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, true
    );

    // Orb 3 – Teal (center)
    scale3.value = withRepeat(
      withSequence(
        withTiming(1.15, { duration: 6000, easing: Easing.inOut(Easing.ease) }),
        withTiming(0.85, { duration: 6000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, true
    );
    translateX3.value = withRepeat(
      withSequence(
        withTiming(-50, { duration: 12000, easing: Easing.inOut(Easing.ease) }),
        withTiming(40, { duration: 12000, easing: Easing.inOut(Easing.ease) })
      ),
      -1, true
    );
  }, []);

  const animatedStyle1 = useAnimatedStyle(() => ({
    transform: [
      { scale: scale1.value },
      { translateY: translateY1.value },
      { translateX: translateX1.value },
    ],
  }));

  const animatedStyle2 = useAnimatedStyle(() => ({
    transform: [
      { scale: scale2.value },
      { translateY: translateY2.value },
    ],
  }));

  const animatedStyle3 = useAnimatedStyle(() => ({
    transform: [
      { scale: scale3.value },
      { translateX: translateX3.value },
    ],
  }));

  return (
    <View style={StyleSheet.absoluteFillObject} className="bg-[#030413] overflow-hidden">
      {/* Orb 1 – Deep Blue */}
      <Animated.View
        style={[animatedStyle1, {
          position: 'absolute',
          width: 380,
          height: 380,
          borderRadius: 190,
          backgroundColor: variant === 'auth' ? 'rgba(59, 130, 246, 0.25)' : 'rgba(30, 58, 138, 0.4)',
          top: '2%',
          left: '-15%',
        }]}
      />
      {/* Orb 2 – Deep Purple */}
      <Animated.View
        style={[animatedStyle2, {
          position: 'absolute',
          width: 420,
          height: 420,
          borderRadius: 210,
          backgroundColor: variant === 'auth' ? 'rgba(139, 92, 246, 0.2)' : 'rgba(88, 28, 135, 0.3)',
          bottom: '5%',
          right: '-20%',
        }]}
      />
      {/* Orb 3 – Teal Accent */}
      <Animated.View
        style={[animatedStyle3, {
          position: 'absolute',
          width: 300,
          height: 300,
          borderRadius: 150,
          backgroundColor: 'rgba(20, 184, 166, 0.15)',
          top: '40%',
          left: '20%',
        }]}
      />

      {/* Blur overlays for atmospheric depth */}
      <BlurView intensity={100} tint="dark" style={StyleSheet.absoluteFillObject} />
      <BlurView intensity={60} tint="dark" style={StyleSheet.absoluteFillObject} />
    </View>
  );
}
