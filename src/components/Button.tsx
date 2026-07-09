import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React, { useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { colors, radius, shadow, type } from '../theme/theme';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'lime';

interface Props {
  title: string;
  onPress?: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
  iconRight?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  small?: boolean;
  style?: ViewStyle;
}

const bgFor: Record<Variant, string> = {
  primary: colors.blue,
  secondary: colors.blueSoft,
  ghost: 'transparent',
  danger: colors.dangerSoft,
  lime: colors.lime,
};

const fgFor: Record<Variant, string> = {
  primary: colors.white,
  secondary: colors.primary,
  ghost: colors.blue,
  danger: colors.danger,
  lime: colors.ink,
};

export default function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  iconRight,
  disabled,
  loading,
  small,
  style,
}: Props) {
  const scale = useRef(new Animated.Value(1)).current;
  const fg = fgFor[variant];

  const animate = (to: number) =>
    Animated.spring(scale, { toValue: to, useNativeDriver: true, speed: 40, bounciness: 6 }).start();

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        accessibilityRole="button"
        disabled={disabled || loading}
        onPressIn={() => animate(0.97)}
        onPressOut={() => animate(1)}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
          onPress?.();
        }}
        style={[
          styles.base,
          small && styles.small,
          { backgroundColor: bgFor[variant] },
          variant === 'primary' && shadow.raised,
          disabled && styles.disabled,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={fg} />
        ) : (
          <>
            {icon && <Ionicons name={icon} size={small ? 16 : 20} color={fg} style={{ marginRight: 8 }} />}
            <Text style={[type.button, small && styles.smallText, { color: fg } as TextStyle]}>{title}</Text>
            {iconRight && (
              <Ionicons name={iconRight} size={small ? 16 : 20} color={fg} style={{ marginLeft: 8 }} />
            )}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 56,
    borderRadius: radius.lg,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: {
    minHeight: 42,
    paddingHorizontal: 16,
    borderRadius: radius.md,
  },
  smallText: { fontSize: 14 },
  disabled: { opacity: 0.45 },
});
