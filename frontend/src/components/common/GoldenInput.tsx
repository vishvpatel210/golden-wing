import React, { useState, forwardRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '@/constants/theme';

export interface GoldenInputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  isPassword?: boolean;
  containerStyle?: ViewStyle;
  required?: boolean;
}

export const GoldenInput = forwardRef<any, GoldenInputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      onRightIconPress,
      isPassword = false,
      containerStyle,
      required = false,
      onFocus,
      onBlur,
      ...textInputProps
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleFocus = (e: any) => {
      setIsFocused(true);
      if (onFocus) onFocus(e);
    };

    const handleBlur = (e: any) => {
      setIsFocused(false);
      if (onBlur) onBlur(e);
    };

    const isSecure = isPassword && !showPassword;

    return (
      <View style={[styles.container, containerStyle]}>
        {label && (
          <View style={styles.labelRow}>
            <Text style={styles.label}>
              {label} {required && <Text style={styles.requiredStar}>*</Text>}
            </Text>
          </View>
        )}

        <View
          style={[
            styles.inputWrapper,
            isFocused && styles.inputWrapperFocused,
            Boolean(error) && styles.inputWrapperError,
          ]}>
          {leftIcon && (
            <Ionicons
              name={leftIcon}
              size={20}
              color={
                error
                  ? Colors.danger
                  : isFocused
                  ? Colors.primary
                  : Colors.textSecondary
              }
              style={styles.leftIcon}
            />
          )}

          <TextInput
            ref={ref}
            style={styles.textInput}
            placeholderTextColor={Colors.textMuted}
            secureTextEntry={isSecure}
            onFocus={handleFocus}
            onBlur={handleBlur}
            autoCorrect={false}
            selectionColor={Colors.primary}
            {...textInputProps}
          />

          {isPassword ? (
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              style={styles.rightIconWrapper}>
              <Ionicons
                name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={isFocused ? Colors.primary : Colors.textSecondary}
              />
            </TouchableOpacity>
          ) : rightIcon ? (
            <TouchableOpacity
              onPress={onRightIconPress}
              disabled={!onRightIconPress}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              style={styles.rightIconWrapper}>
              <Ionicons
                name={rightIcon}
                size={20}
                color={
                  error
                    ? Colors.danger
                    : isFocused
                    ? Colors.primary
                    : Colors.textSecondary
                }
              />
            </TouchableOpacity>
          ) : null}
        </View>

        {error ? (
          <View style={styles.messageRow}>
            <Ionicons name="alert-circle" size={14} color={Colors.danger} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : helperText ? (
          <Text style={styles.helperText}>{helperText}</Text>
        ) : null}
      </View>
    );
  }
);

GoldenInput.displayName = 'GoldenInput';

const styles = StyleSheet.create({
  container: {
    gap: Spacing.xs,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  label: {
    ...Typography.caption,
    color: Colors.textSecondary,
    letterSpacing: 1,
    fontWeight: '600',
    fontSize: 11,
  },
  requiredStar: {
    color: Colors.primary,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.inputBackground,
    borderWidth: 1,
    borderColor: Colors.inputBorder,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.base,
    height: 52,
  },
  inputWrapperFocused: {
    borderColor: Colors.primary,
    backgroundColor: '#161616',
  },
  inputWrapperError: {
    borderColor: Colors.danger,
    backgroundColor: 'rgba(255, 69, 58, 0.05)',
  },
  leftIcon: {
    marginRight: Spacing.sm,
  },
  textInput: {
    flex: 1,
    color: Colors.text,
    ...Typography.body,
    height: '100%',
    paddingVertical: 0,
  },
  rightIconWrapper: {
    paddingLeft: Spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.danger,
    fontSize: 11,
  },
  helperText: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontSize: 11,
  },
});
