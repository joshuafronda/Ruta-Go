import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AnimatedBackground from '../components/AnimatedBackground';
import GlassPanel from '../components/GlassPanel';
import ScreenWrapper, { FadeIn } from '../components/ScreenWrapper';
import GradientButton from '../components/GradientButton';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.replace('/home');
    }, 1500);
  };

  return (
    <ScreenWrapper>
      <AnimatedBackground />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
          keyboardShouldPersistTaps="handled"
          className="flex-1 px-6"
        >
          {/* Brand Header */}
          <FadeIn index={0}>
            <View className="items-center mb-12">
              <View className="w-20 h-20 rounded-3xl bg-white/10 items-center justify-center mb-5 border border-white/20">
                <Ionicons name="navigate" size={36} color="#A78BFA" />
              </View>
              <Text className="text-white text-4xl font-bold tracking-tighter mb-2">Ruta Go</Text>
              <Text className="text-white/50 text-base font-medium tracking-wide">Your journey, your story</Text>
            </View>
          </FadeIn>

          {/* Login Form */}
          <FadeIn index={1}>
            <GlassPanel className="mb-6" contentContainerClassName="p-6">
              {/* Email */}
              <Text className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-2 ml-1">Email</Text>
              <View className="flex-row items-center bg-white/5 rounded-xl px-4 py-3 mb-5 border border-white/10">
                <Ionicons name="mail-outline" size={18} color="rgba(255,255,255,0.4)" />
                <TextInput
                  className="flex-1 text-white text-base ml-3"
                  placeholder="your@email.com"
                  placeholderTextColor="rgba(255,255,255,0.25)"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Password */}
              <Text className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-2 ml-1">Password</Text>
              <View className="flex-row items-center bg-white/5 rounded-xl px-4 py-3 mb-2 border border-white/10">
                <Ionicons name="lock-closed-outline" size={18} color="rgba(255,255,255,0.4)" />
                <TextInput
                  className="flex-1 text-white text-base ml-3"
                  placeholder="••••••••"
                  placeholderTextColor="rgba(255,255,255,0.25)"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons name={showPassword ? 'eye-off-outline' : 'eye-outline'} size={18} color="rgba(255,255,255,0.4)" />
                </TouchableOpacity>
              </View>

              <TouchableOpacity className="self-end mb-6">
                <Text className="text-purple-400 text-sm font-medium">Forgot password?</Text>
              </TouchableOpacity>

              {/* Sign In Button */}
              <GradientButton
                title="Sign In"
                onPress={handleLogin}
                icon="arrow-forward"
                loading={isLoading}
              />
            </GlassPanel>
          </FadeIn>

          {/* Divider */}
          <FadeIn index={2}>
            <View className="flex-row items-center mb-6">
              <View className="flex-1 h-[1px] bg-white/10" />
              <Text className="text-white/30 mx-4 text-sm font-medium">or continue with</Text>
              <View className="flex-1 h-[1px] bg-white/10" />
            </View>
          </FadeIn>

          {/* Social Buttons */}
          <FadeIn index={3}>
            <View className="flex-row gap-4 mb-8">
              <TouchableOpacity className="flex-1 flex-row items-center justify-center bg-white/5 border border-white/10 rounded-2xl py-4">
                <Ionicons name="logo-google" size={20} color="white" />
                <Text className="text-white font-semibold ml-2">Google</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex-1 flex-row items-center justify-center bg-white/5 border border-white/10 rounded-2xl py-4">
                <Ionicons name="logo-apple" size={20} color="white" />
                <Text className="text-white font-semibold ml-2">Apple</Text>
              </TouchableOpacity>
            </View>
          </FadeIn>

          {/* Register Link */}
          <FadeIn index={4}>
            <View className="flex-row justify-center">
              <Text className="text-white/40 text-base">Don't have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/register')}>
                <Text className="text-purple-400 text-base font-bold">Sign Up</Text>
              </TouchableOpacity>
            </View>
          </FadeIn>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
