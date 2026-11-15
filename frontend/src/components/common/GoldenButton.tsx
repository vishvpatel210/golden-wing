import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface GoldenButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
}

export const GoldenButton: React.FC<GoldenButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  fullWidth = true,
}) => {
  const isInteractive = !loading && !disabled;

  const getContainerSizeStyle = (): ViewStyle => {
    switch (size) {
      case 'sm':
        return { paddingVertical: Spacing.sm, paddingHorizontal: Spacing.md, height: 38 };
      case 'lg':
        return { paddingVertical: Spacing.base, paddingHorizontal: Spacing.xl, height: 56 };
      case 'md':
      default:
        return { paddingVertical: Spacing.md, paddingHorizontal: Spacing.lg, height: 48 };
    }
  };

  const getTextSizeStyle = (): TextStyle => {
    switch (size) {
      case 'sm':
        return { ...Typography.caption, fontSize: 13, fontWeight: '700' };
      case 'lg':
        return { ...Typography.button, fontSize: 17, fontWeight: '700' };
      case 'md':
      default:
        return { ...Typography.button, fontSize: 15, fontWeight: '700' };
    }
  };

  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;

  // Render primary variant with Royal Gold Gradient
  if (variant === 'primary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={!isInteractive}
        activeOpacity={0.85}
        style={[
          styles.baseButton,
          fullWidth && styles.fullWidth,
          disabled && styles.disabled,
          style,
        ]}>
        <LinearGradient
          colors={disabled ? ['#4A4020', '#2E2714'] : ['#F5D76E', '#D4AF37', '#B38F1F']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.gradientInner, getContainerSizeStyle()]}>
          {loading ? (
            <ActivityIndicator size="small" color="#080808" />
          ) : (
            <View style={styles.contentRow}>
              {leftIcon && (
                <Ionicons
                  name={leftIcon}
                  size={iconSize}
                  color={disabled ? Colors.textMuted : '#080808'}
                />
              )}
              <Text
                style={[
                  styles.primaryText,
                  getTextSizeStyle(),
                  disabled && styles.disabledText,
                  textStyle,
                ]}>
                {title}
              </Text>
              {rightIcon && (
                <Ionicons
                  name={rightIcon}
                  size={iconSize}
                  color={disabled ? Colors.textMuted : '#080808'}
                />
              )}
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  // Other variants: secondary, outline, ghost, danger
  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: Colors.card,
          borderWidth: 1,
          borderColor: Colors.borderGold,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: Colors.primary,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
        };
      case 'danger':
        return {
          backgroundColor: Colors.dangerBackground,
          borderWidth: 1,
          borderColor: 'rgba(255, 69, 58, 0.4)',
        };
      default:
        return {};
    }
  };

  const getTextColor = (): string => {
    if (disabled) return Colors.textMuted;
    switch (variant) {
      case 'secondary':
      case 'outline':
        return Colors.primary;
      case 'ghost':
        return Colors.textSecondary;
      case 'danger':
        return Colors.danger;
      default:
        return Colors.text;
    }
  };

  const textColor = getTextColor();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!isInteractive}
      activeOpacity={0.8}
      style={[
        styles.baseButton,
        getContainerSizeStyle(),
        getVariantStyle(),
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <View style={styles.contentRow}>
          {leftIcon && <Ionicons name={leftIcon} size={iconSize} color={textColor} />}
          <Text style={[{ color: textColor }, getTextSizeStyle(), textStyle]}>
            {title}
          </Text>
          {rightIcon && <Ionicons name={rightIcon} size={iconSize} color={textColor} />}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  baseButton: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  gradientInner: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  primaryText: {
    color: '#080808',
  },
  disabled: {
    opacity: 0.6,
  },
  disabledText: {
    color: Colors.textMuted,
  },
});
