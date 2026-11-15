import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';
import { useAuthStore, MOCK_USER } from '@/store/authStore';
import { authService } from '@/services/authService';
import { loginSchema, LoginFormData } from '@/utils/validation';
import { GoldenButton } from '@/components/common/GoldenButton';
import { GoldenInput } from '@/components/common/GoldenInput';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuthStore();

  const [authError, setAuthError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'alexander.wright@goldenwing.luxury',
      password: 'Password123#',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setAuthError('');
    setIsSubmitting(true);

    try {
      const { token, user } = await authService.login(data.email, data.password);
      await login(token, user);
      router.replace('/(tabs)/index');
    } catch {
      setAuthError('Invalid credentials. Please verify your email and password.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsSubmitting(true);
    try {
      const { token, user } = await authService.login('alexander.wright@goldenwing.luxury', 'Password123#');
      await login(token, user);
      router.replace('/(tabs)/index');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#161309', '#080808', '#050505']}
        style={StyleSheet.absoluteFill}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled">
          {/* Header Brand */}
          <View style={styles.header}>
            <View style={styles.logoBadge}>
              <LinearGradient
                colors={['#F5D76E', '#D4AF37', '#997E24']}
                style={styles.logoGradient}>
                <Ionicons name="airplane" size={28} color="#080808" />
              </LinearGradient>
            </View>
            <Text style={styles.brandTitle}>GOLDENWING</Text>
            <Text style={styles.title}>Privileged Sign In</Text>
            <Text style={styles.subtitle}>
              Access your royal flight itineraries, private suites, and concierge services.
            </Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {authError ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={16} color={Colors.danger} />
                <Text style={styles.errorText}>{authError}</Text>
              </View>
            ) : null}

            {/* Email Controller */}
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <GoldenInput
                  label="EMAIL ADDRESS"
                  placeholder="name@example.com"
                  leftIcon="mail-outline"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.email?.message}
                  required
                />
              )}
            />

            {/* Password Controller */}
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <GoldenInput
                  label="PASSWORD"
                  placeholder="••••••••••••"
                  leftIcon="lock-closed-outline"
                  isPassword
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={errors.password?.message}
                  required
                />
              )}
            />

            <View style={styles.forgotRow}>
              <TouchableOpacity
                onPress={() => {}}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>
            </View>

            {/* Sign In Button */}
            <GoldenButton
              title="Sign In to GoldenWing"
              onPress={handleSubmit(onSubmit)}
              loading={isSubmitting}
              rightIcon="arrow-forward"
              size="lg"
            />

            {/* Quick Demo Access Button */}
            <TouchableOpacity
              onPress={handleDemoLogin}
              activeOpacity={0.8}
              style={styles.demoButton}>
              <Ionicons name="flash" size={16} color={Colors.primary} />
              <Text style={styles.demoButtonText}>Quick Royal Pass (One-Click Demo)</Text>
            </TouchableOpacity>

            {/* Register Link */}
            <View style={styles.footerRow}>
              <Text style={styles.footerText}>New to GoldenWing? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                <Text style={styles.registerLink}>Create Membership</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xxl,
  },
  logoBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    padding: 2,
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
    marginBottom: Spacing.sm,
  },
  logoGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandTitle: {
    ...Typography.caption,
    color: Colors.primary,
    letterSpacing: 3,
    fontWeight: '800',
    fontSize: 10,
    marginBottom: 4,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    textAlign: 'center',
    maxWidth: 290,
    lineHeight: 18,
  },
  form: {
    gap: Spacing.base,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.dangerBackground,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: 'rgba(255, 69, 58, 0.3)',
  },
  errorText: {
    ...Typography.caption,
    color: Colors.danger,
    flex: 1,
  },
  forgotRow: {
    alignItems: 'flex-end',
    marginTop: -4,
  },
  forgotText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  demoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: 'rgba(212, 175, 55, 0.35)',
    backgroundColor: 'rgba(212, 175, 55, 0.06)',
    gap: Spacing.xs,
    marginTop: Spacing.xs,
  },
  demoButtonText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  footerText: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
  },
  registerLink: {
    ...Typography.bodySmall,
    color: Colors.primary,
    fontWeight: '700',
  },
});
