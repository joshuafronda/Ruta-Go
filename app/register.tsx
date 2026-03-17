import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AnimatedBackground from '../components/AnimatedBackground';
import GlassPanel from '../components/GlassPanel';
import ScreenWrapper, { FadeIn } from '../components/ScreenWrapper';
import GradientButton from '../components/GradientButton';

export default function RegisterScreen() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = () => {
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
            <View className="items-center mb-8 mt-12">
              <View className="w-20 h-20 rounded-3xl bg-white/10 items-center justify-center mb-5 border border-white/20">
                <Ionicons name="person-add" size={32} color="#60A5FA" />
              </View>
              <Text className="text-white text-3xl font-bold tracking-tighter mb-2">Create Account</Text>
              <Text className="text-white/50 text-base font-medium">Start your storytelling journey</Text>
            </View>
          </FadeIn>

          {/* Register Form */}
          <FadeIn index={1}>
            <GlassPanel className="mb-6" contentContainerClassName="p-6">
              {/* Full Name */}
              <Text className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-2 ml-1">Full Name</Text>
              <View className="flex-row items-center bg-white/5 rounded-xl px-4 py-3 mb-5 border border-white/10">
                <Ionicons name="person-outline" size={18} color="rgba(255,255,255,0.4)" />
                <TextInput
                  className="flex-1 text-white text-base ml-3"
                  placeholder="John Doe"
                  placeholderTextColor="rgba(255,255,255,0.25)"
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>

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
              <View className="flex-row items-center bg-white/5 rounded-xl px-4 py-3 mb-5 border border-white/10">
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

              {/* Confirm Password */}
              <Text className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-2 ml-1">Confirm Password</Text>
              <View className="flex-row items-center bg-white/5 rounded-xl px-4 py-3 mb-6 border border-white/10">
                <Ionicons name="shield-checkmark-outline" size={18} color="rgba(255,255,255,0.4)" />
                <TextInput
                  className="flex-1 text-white text-base ml-3"
                  placeholder="••••••••"
                  placeholderTextColor="rgba(255,255,255,0.25)"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showPassword}
                />
              </View>

              {/* Create Account Button */}
              <GradientButton
                title="Create Account"
                onPress={handleRegister}
                icon="rocket"
                loading={isLoading}
                colors={['#3B82F6', '#6366F1', '#8B5CF6']}
              />
            </GlassPanel>
          </FadeIn>

          {/* Login Link */}
          <FadeIn index={2}>
            <View className="flex-row justify-center mb-8">
              <Text className="text-white/40 text-base">Already have an account? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-blue-400 text-base font-bold">Sign In</Text>
              </TouchableOpacity>
            </View>
          </FadeIn>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
}
