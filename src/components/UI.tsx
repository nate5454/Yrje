import { Ionicons } from '@expo/vector-icons';
import React, { ReactNode, useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, radius, shadow, spacing, type } from '../theme/theme';

/* ---------- Screen ---------- */

export function Screen({
  children,
  scroll = true,
  padded = true,
  style,
  bottom,
  edges = ['top'],
}: {
  children: ReactNode;
  scroll?: boolean;
  padded?: boolean;
  style?: ViewStyle;
  bottom?: ReactNode;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
}) {
  const inner = padded ? { paddingHorizontal: spacing(5) } : undefined;
  return (
    <SafeAreaView style={[styles.screen, style]} edges={edges}>
      {scroll ? (
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={[inner, { paddingBottom: spacing(10) }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, inner]}>{children}</View>
      )}
      {bottom && <View style={[styles.bottomBar, shadow.raised]}>{bottom}</View>}
    </SafeAreaView>
  );
}

/* ---------- Card ---------- */

export function Card({
  children,
  style,
  onPress,
  tint = colors.white,
}: {
  children: ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  tint?: string;
}) {
  const body = (
    <View style={[styles.card, shadow.card, { backgroundColor: tint }, style]}>{children}</View>
  );
  if (!onPress) return body;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.92 : 1 })}>
      {body}
    </Pressable>
  );
}

/* ---------- Progress bar ---------- */

export function ProgressBar({ progress, color = colors.blue }: { progress: number; color?: string }) {
  const anim = useRef(new Animated.Value(progress)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: progress, duration: 350, useNativeDriver: false }).start();
  }, [progress, anim]);
  return (
    <View style={styles.progressTrack}>
      <Animated.View
        style={[
          styles.progressFill,
          {
            backgroundColor: color,
            width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
          },
        ]}
      />
    </View>
  );
}

/* ---------- Text field ---------- */

export function Field({
  label,
  icon,
  style,
  ...props
}: TextInputProps & { label?: string; icon?: keyof typeof Ionicons.glyphMap; style?: ViewStyle }) {
  return (
    <View style={[{ marginBottom: spacing(4) }, style]}>
      {label && <Text style={[type.smallStrong, { marginBottom: 8 }]}>{label}</Text>}
      <View style={styles.fieldWrap}>
        {icon && <Ionicons name={icon} size={20} color={colors.inkFaint} style={{ marginRight: 10 }} />}
        <TextInput
          placeholderTextColor={colors.inkFaint}
          style={styles.fieldInput}
          {...props}
        />
      </View>
    </View>
  );
}

/* ---------- Chip ---------- */

export function Chip({
  label,
  selected,
  onPress,
  icon,
}: {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && { backgroundColor: colors.blue, borderColor: colors.blue }]}
    >
      {icon && (
        <Ionicons
          name={icon}
          size={16}
          color={selected ? colors.white : colors.inkSoft}
          style={{ marginRight: 6 }}
        />
      )}
      <Text style={[type.smallStrong, { color: selected ? colors.white : colors.inkSoft }]}>{label}</Text>
    </Pressable>
  );
}

/* ---------- Avatar ---------- */

export function Avatar({ emoji, size = 52 }: { emoji: string; size?: number }) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.blueSoft,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontSize: size * 0.5 }}>{emoji}</Text>
    </View>
  );
}

/* ---------- Star rating ---------- */

export function Stars({
  rating,
  onChange,
  size = 36,
}: {
  rating: number;
  onChange?: (n: number) => void;
  size?: number;
}) {
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable key={n} disabled={!onChange} onPress={() => onChange?.(n)} hitSlop={6}>
          <Ionicons
            name={n <= rating ? 'star' : 'star-outline'}
            size={size}
            color={n <= rating ? colors.yellow : colors.line}
          />
        </Pressable>
      ))}
    </View>
  );
}

/* ---------- Empty state ---------- */

export function EmptyState({
  icon,
  title,
  message,
  children,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
  children?: ReactNode;
}) {
  return (
    <View style={styles.empty}>
      <View style={styles.emptyBadge}>
        <Ionicons name={icon} size={40} color={colors.blue} />
      </View>
      <Text style={[type.h2, { marginTop: spacing(4), textAlign: 'center' }]}>{title}</Text>
      <Text style={[type.body, { marginTop: spacing(2), textAlign: 'center' }]}>{message}</Text>
      {children && <View style={{ marginTop: spacing(5), alignSelf: 'stretch' }}>{children}</View>}
    </View>
  );
}

/* ---------- Animated logo (loading) ---------- */

export function LogoPulse({ size = 180 }: { size?: number }) {
  const scale = useRef(new Animated.Value(0.95)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, { toValue: 1.05, duration: 900, useNativeDriver: true }),
        Animated.timing(scale, { toValue: 0.95, duration: 900, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [scale]);
  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Image
        source={require('../../assets/logo.png')}
        style={{ width: size, height: size, resizeMode: 'contain' }}
      />
    </Animated.View>
  );
}

/* ---------- Bubbles (brand decoration) ---------- */

export function Bubble({ size, x, y, color = colors.blueSoft }: { size: number; x: number; y: number; color?: string }) {
  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        opacity: 0.6,
      }}
    />
  );
}

/* ---------- Section header ---------- */

export function SectionHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={type.h3}>{title}</Text>
      {action && (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={[type.smallStrong, { color: colors.blue }]}>{action}</Text>
        </Pressable>
      )}
    </View>
  );
}

/* ---------- Mock photo capture tile ---------- */

export function PhotoTile({
  label,
  captured,
  onPress,
}: {
  label: string;
  captured: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.photoTile, captured && { backgroundColor: colors.successSoft, borderColor: colors.success }]}
    >
      <Ionicons
        name={captured ? 'checkmark-circle' : 'camera-outline'}
        size={34}
        color={captured ? colors.success : colors.blue}
      />
      <Text style={[type.smallStrong, { marginTop: 8, color: captured ? colors.success : colors.inkSoft }]}>
        {captured ? 'Photo added' : label}
      </Text>
    </Pressable>
  );
}

/* ---------- Row ---------- */

export function Row({
  children,
  style,
  gap = 0,
}: {
  children: ReactNode;
  style?: ViewStyle;
  gap?: number;
}) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  bottomBar: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing(5),
    paddingTop: spacing(3),
    paddingBottom: spacing(8),
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
  },
  card: {
    borderRadius: radius.lg,
    padding: spacing(4),
  },
  progressTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.blueSoft,
    overflow: 'hidden',
  },
  progressFill: { height: 8, borderRadius: 4 },
  fieldWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgSubtle,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    minHeight: 54,
  },
  fieldInput: { flex: 1, fontSize: 16, color: colors.ink, paddingVertical: 14 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
  empty: { alignItems: 'center', paddingVertical: spacing(12), paddingHorizontal: spacing(6) },
  emptyBadge: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing(6),
    marginBottom: spacing(3),
  },
  photoTile: {
    flex: 1,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.blue,
    backgroundColor: colors.blueSofter,
    borderRadius: radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing(6),
  },
});
