import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

export type BadgeVariant = 'gold' | 'success' | 'warning' | 'danger' | 'neutral';

interface GoldenBadgeProps {
  label: string;
  variant?: BadgeVariant;
  icon?: keyof typeof Ionicons.glyphMap;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export const GoldenBadge: React.FC<GoldenBadgeProps> = ({
  label,
  variant = 'gold',
  icon,
  size = 'md',
  style,
}) => {
  const getColors = () => {
    switch (variant) {
      case 'gold':
        return {
          bg: 'rgba(212, 175, 55, 0.15)',
          border: 'rgba(212, 175, 55, 0.4)',
          text: Colors.primary,
        };
      case 'success':
        return {
          bg: Colors.successBackground,
          border: 'rgba(52, 199, 89, 0.4)',
          text: Colors.success,
        };
      case 'warning':
        return {
          bg: Colors.warningBackground,
          border: 'rgba(255, 159, 10, 0.4)',
          text: Colors.warning,
        };
      case 'danger':
        return {
          bg: Colors.dangerBackground,
          border: 'rgba(255, 69, 58, 0.4)',
          text: Colors.danger,
        };
      case 'neutral':
      default:
        return {
          bg: '#1C1C1E',
          border: Colors.border,
          text: Colors.textSecondary,
        };
    }
  };

  const current = getColors();
  const iconSize = size === 'sm' ? 10 : 12;

  return (
    <View
      style={[
        styles.badge,
        size === 'sm' ? styles.badgeSm : styles.badgeMd,
        { backgroundColor: current.bg, borderColor: current.border },
        style,
      ]}>
      {icon && <Ionicons name={icon} size={iconSize} color={current.text} />}
      <Text
        style={[
          styles.text,
          size === 'sm' ? styles.textSm : styles.textMd,
          { color: current.text },
        ]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    gap: 4,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: Spacing.xs + 2,
    paddingVertical: 2,
  },
  badgeMd: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  text: {
    ...Typography.caption,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  textSm: {
    fontSize: 9,
  },
  textMd: {
    fontSize: 11,
  },
});
