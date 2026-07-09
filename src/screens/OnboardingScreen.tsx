import { Ionicons } from '@expo/vector-icons';
import React, { useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import { Field, ProgressBar, Screen } from '../components/UI';
import { useStore } from '../store/useStore';
import { colors, radius, shadow, spacing, type } from '../theme/theme';
import { RootScreenProps } from '../navigation/types';

const FREQUENCIES = [
  { key: 'weekly', label: 'Every week', icon: 'calendar', blurb: 'A regular in the laundry room' },
  { key: 'biweekly', label: 'Every two weeks', icon: 'calendar-outline', blurb: 'When the hamper says so' },
  { key: 'monthly', label: 'Once a month', icon: 'moon-outline', blurb: 'Marathon laundry days' },
  { key: 'rarely', label: 'As little as possible', icon: 'sparkles-outline', blurb: 'That’s why you’re here' },
];

const PRIORITIES = [
  { key: 'speed', label: 'Speed', icon: 'flash', blurb: 'Back in my closet, fast' },
  { key: 'price', label: 'Price', icon: 'pricetag', blurb: 'Best value for my money' },
  { key: 'quality', label: 'Quality', icon: 'ribbon', blurb: 'Treat my clothes with care' },
];

const PREFERENCES = [
  { key: 'fragrance_free', label: 'Fragrance-free detergent', icon: 'leaf-outline' },
  { key: 'delicates', label: 'I have delicates', icon: 'rose-outline' },
  { key: 'hypoallergenic', label: 'Hypoallergenic', icon: 'medkit-outline' },
  { key: 'hang_dry', label: 'Hang-dry some items', icon: 'shirt-outline' },
  { key: 'eco', label: 'Eco-friendly wash', icon: 'earth-outline' },
];

const TITLES = [
  { title: 'How often do you do laundry?', sub: 'We’ll suggest the right pickup schedule.' },
  { title: 'What matters most to you?', sub: 'We’ll match you with the right washers.' },
  { title: 'Any preferences?', sub: 'Your washer sees these on every order.' },
  { title: 'Where should we pick up?', sub: 'Your address is only shared with your washer.' },
];

export default function OnboardingScreen({ navigation }: RootScreenProps<'Onboarding'>) {
  const [step, setStep] = useState(0);
  const { onboarding, setOnboarding, completeOnboarding } = useStore();
  const [address, setAddress] = useState(onboarding.address ?? '');
  const [apt, setApt] = useState('');
  const fade = useRef(new Animated.Value(1)).current;

  const goTo = (next: number) => {
    Animated.timing(fade, { toValue: 0, duration: 140, useNativeDriver: true }).start(() => {
      setStep(next);
      Animated.timing(fade, { toValue: 1, duration: 220, useNativeDriver: true }).start();
    });
  };

  const next = () => {
    if (step < 3) goTo(step + 1);
    else {
      setOnboarding({ address: apt ? `${address}, ${apt}` : address });
      completeOnboarding();
      navigation.navigate('Auth', { mode: 'signup' });
    }
  };

  const canContinue =
    (step === 0 && !!onboarding.frequency) ||
    (step === 1 && !!onboarding.priority) ||
    step === 2 ||
    (step === 3 && address.trim().length > 3);

  return (
    <Screen
      scroll={false}
      edges={['top', 'bottom']}
      bottom={
        <Button
          title={step < 3 ? 'Continue' : 'Looks good — create my account'}
          iconRight={step < 3 ? 'arrow-forward' : 'checkmark'}
          disabled={!canContinue}
          onPress={next}
        />
      }
    >
      <View style={styles.topRow}>
        <Pressable onPress={() => (step > 0 ? goTo(step - 1) : navigation.goBack())} hitSlop={10}>
          <Ionicons name="arrow-back" size={24} color={colors.ink} />
        </Pressable>
        <View style={{ flex: 1, marginHorizontal: spacing(4) }}>
          <ProgressBar progress={(step + 1) / 4} />
        </View>
        <Text style={type.smallStrong}>{step + 1}/4</Text>
      </View>

      <Animated.View style={{ flex: 1, opacity: fade }}>
        <Text style={[type.h1, { marginTop: spacing(6) }]}>{TITLES[step].title}</Text>
        <Text style={[type.body, { marginTop: spacing(2), marginBottom: spacing(6) }]}>
          {TITLES[step].sub}
        </Text>

        {step === 0 &&
          FREQUENCIES.map((f) => (
            <OptionCard
              key={f.key}
              icon={f.icon}
              label={f.label}
              blurb={f.blurb}
              selected={onboarding.frequency === f.key}
              onPress={() => setOnboarding({ frequency: f.key })}
            />
          ))}

        {step === 1 &&
          PRIORITIES.map((p) => (
            <OptionCard
              key={p.key}
              icon={p.icon}
              label={p.label}
              blurb={p.blurb}
              selected={onboarding.priority === p.key}
              onPress={() => setOnboarding({ priority: p.key })}
            />
          ))}

        {step === 2 && (
          <>
            {PREFERENCES.map((p) => {
              const selected = onboarding.preferences.includes(p.key);
              return (
                <OptionCard
                  key={p.key}
                  icon={p.icon}
                  label={p.label}
                  selected={selected}
                  check
                  onPress={() =>
                    setOnboarding({
                      preferences: selected
                        ? onboarding.preferences.filter((x) => x !== p.key)
                        : [...onboarding.preferences, p.key],
                    })
                  }
                />
              );
            })}
            <Text style={[type.small, { textAlign: 'center', marginTop: spacing(3) }]}>
              Optional — you can change these anytime.
            </Text>
          </>
        )}

        {step === 3 && (
          <>
            <Field
              label="Street address"
              icon="location-outline"
              placeholder="123 Main Street"
              value={address}
              onChangeText={setAddress}
              autoComplete="street-address"
            />
            <Field
              label="Apt / unit (optional)"
              icon="business-outline"
              placeholder="Apt 4B"
              value={apt}
              onChangeText={setApt}
            />
            <View style={styles.tipBox}>
              <Ionicons name="shield-checkmark-outline" size={20} color={colors.blue} />
              <Text style={[type.small, { flex: 1, marginLeft: 10, color: colors.primary }]}>
                Pickups are contact-free. Leave your bags at the door and we’ll handle the rest.
              </Text>
            </View>
          </>
        )}
      </Animated.View>
    </Screen>
  );
}

function OptionCard({
  icon,
  label,
  blurb,
  selected,
  onPress,
  check,
}: {
  icon: string;
  label: string;
  blurb?: string;
  selected: boolean;
  onPress: () => void;
  check?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.option, shadow.subtle, selected && styles.optionSelected]}
    >
      <View style={[styles.optionIcon, selected && { backgroundColor: colors.blue }]}>
        <Ionicons name={icon as any} size={22} color={selected ? colors.white : colors.blue} />
      </View>
      <View style={{ flex: 1, marginLeft: spacing(3) }}>
        <Text style={type.bodyStrong}>{label}</Text>
        {blurb && <Text style={[type.small, { marginTop: 2 }]}>{blurb}</Text>}
      </View>
      <Ionicons
        name={
          check
            ? selected
              ? 'checkbox'
              : 'square-outline'
            : selected
              ? 'radio-button-on'
              : 'radio-button-off'
        }
        size={22}
        color={selected ? colors.blue : colors.line}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', paddingTop: spacing(3) },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginBottom: spacing(3),
  },
  optionSelected: { borderColor: colors.blue, backgroundColor: colors.blueSofter },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.blueSofter,
    borderRadius: radius.md,
    padding: spacing(3),
    marginTop: spacing(2),
  },
});
