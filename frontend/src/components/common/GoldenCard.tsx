import React from 'react';
import { View, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Spacing } from '@/constants/theme';

interface GoldenCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  gradient?: boolean;
  borderGold?: boolean;
}

export const GoldenCard: React.FC<GoldenCardProps> = ({
  children,
  onPress,
  style,
  gradient = false,
  borderGold = false,
}) => {
  const content = gradient ? (
    <LinearGradient
      colors={['#1E1C15', '#141414', '#0E0E0E']}
      style={[styles.gradientInner, style]}>
      {children}
    </LinearGradient>
  ) : (
    <View style={[styles.inner, style]}>{children}</View>
  );

  const containerStyle = [
    styles.card,
    borderGold && styles.cardGoldBorder,
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.85}
        style={containerStyle}>
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={containerStyle}>{content}</View>;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardGoldBorder: {
    borderColor: 'rgba(212, 175, 55, 0.35)',
  },
  inner: {
    padding: Spacing.base,
  },
  gradientInner: {
    padding: Spacing.base,
  },
});
