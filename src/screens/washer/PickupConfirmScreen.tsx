import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Button from '../../components/Button';
import { Card, PhotoTile, Row, Screen } from '../../components/UI';
import { PRICING } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, radius, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

export default function PickupConfirmScreen({ navigation, route }: RootScreenProps<'PickupConfirm'>) {
  const order = useStore((s) => s.orders.find((o) => o.id === route.params.orderId));
  const logPickup = useStore((s) => s.logPickup);
  const [photo, setPhoto] = useState(false);
  const [weight, setWeight] = useState(order?.estWeightLbs ?? 15);
  const [bags, setBags] = useState(2);

  if (!order) return null;
  const canConfirm = photo && weight >= PRICING.minLbs;

  const confirm = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    logPickup(order.id, weight, bags);
    navigation.replace('JobProgress', { orderId: order.id });
  };

  return (
    <Screen
      bottom={
        <Button
          title="Confirm pickup"
          icon="checkmark-circle-outline"
          disabled={!canConfirm}
          onPress={confirm}
        />
      }
    >
      <Text style={[type.h1, { marginTop: spacing(2) }]}>Log the pickup</Text>
      <Text style={[type.body, { marginTop: spacing(2) }]}>
        Snap a photo of the bags and record the weight — this sets the final price for{' '}
        {order.customerName ?? 'the customer'}.
      </Text>

      {/* Photo */}
      <Text style={[type.label, styles.label]}>Bag photo</Text>
      <Row gap={10}>
        <PhotoTile label="Take bag photo" captured={photo} onPress={() => setPhoto(true)} />
      </Row>
      <Text style={[type.small, { marginTop: spacing(2) }]}>
        The customer sees this photo — make sure all bags are visible.
      </Text>

      {/* Weight */}
      <Text style={[type.label, styles.label]}>Weight (lbs)</Text>
      <Card>
        <Row style={{ justifyContent: 'space-between' }}>
          <Stepper
            value={weight}
            onChange={setWeight}
            min={PRICING.minLbs}
            max={80}
            step={1}
            suffix=" lbs"
          />
        </Row>
        <Text style={[type.small, { marginTop: spacing(2) }]}>
          Estimated at ~{order.estWeightLbs} lbs • {PRICING.minLbs} lb minimum applies
        </Text>
      </Card>

      {/* Bags */}
      <Text style={[type.label, styles.label]}>Bag count</Text>
      <Card>
        <Stepper value={bags} onChange={setBags} min={1} max={8} step={1} suffix={bags === 1 ? ' bag' : ' bags'} />
      </Card>

      {/* Price preview */}
      <Card tint={colors.blueSofter} style={{ marginTop: spacing(6) }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Text style={type.bodyStrong}>Updated order total</Text>
          <Text style={type.h3}>${(weight * PRICING.perLb + order.deliveryFee).toFixed(2)}</Text>
        </Row>
        <Row style={{ justifyContent: 'space-between', marginTop: 6 }}>
          <Text style={type.small}>Your payout (75%)</Text>
          <Text style={[type.smallStrong, { color: colors.limeDark }]}>
            ${(weight * PRICING.perLb * 0.75).toFixed(2)}
          </Text>
        </Row>
      </Card>
    </Screen>
  );
}

function Stepper({
  value,
  onChange,
  min,
  max,
  step,
  suffix,
}: {
  value: number;
  onChange: (n: number) => void;
  min: number;
  max: number;
  step: number;
  suffix?: string;
}) {
  return (
    <Row style={{ justifyContent: 'space-between', flex: 1 }}>
      <StepBtn icon="remove" disabled={value <= min} onPress={() => onChange(Math.max(min, value - step))} />
      <Text style={type.h1}>
        {value}
        <Text style={type.body}>{suffix}</Text>
      </Text>
      <StepBtn icon="add" disabled={value >= max} onPress={() => onChange(Math.min(max, value + step))} />
    </Row>
  );
}

function StepBtn({
  icon,
  onPress,
  disabled,
}: {
  icon: 'add' | 'remove';
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.stepBtn, disabled && { opacity: 0.35 }]}
      hitSlop={6}
    >
      <Ionicons name={icon} size={24} color={colors.white} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: spacing(6), marginBottom: spacing(3) },
  stepBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.blue,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
