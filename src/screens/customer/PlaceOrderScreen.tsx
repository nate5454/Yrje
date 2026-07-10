import { Ionicons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../../components/Button';
import { PriceLine } from '../../components/OrderBits';
import { Chip, Field, Row, Screen } from '../../components/UI';
import { orderPrice, PRICING, SERVICE_META, ServiceType } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

const SERVICES: ServiceType[] = ['wash_fold', 'dry_cleaning', 'express'];

const DATES = ['Today', 'Tomorrow', 'Fri, Jul 11', 'Sat, Jul 12'];
const WINDOWS = ['8–10 AM', '10–12 PM', '1–3 PM', '3–5 PM', '5–7 PM'];
const SIZES = [
  { key: 12, label: 'Small', desc: '~1 bag • 12 lbs' },
  { key: 20, label: 'Medium', desc: '~2 bags • 20 lbs' },
  { key: 32, label: 'Large', desc: '~3 bags • 32 lbs' },
];

export default function PlaceOrderScreen({ navigation, route }: RootScreenProps<'PlaceOrder'>) {
  const onboardingAddress = useStore((s) => s.onboarding.address);
  const placeOrder = useStore((s) => s.placeOrder);

  const [service, setService] = useState<ServiceType>(route.params?.service ?? 'wash_fold');
  const [address, setAddress] = useState(onboardingAddress ?? '');
  const [date, setDate] = useState(DATES[0]);
  const [window, setWindow] = useState(WINDOWS[2]);
  const [weight, setWeight] = useState(20);
  const [instructions, setInstructions] = useState('');
  const [placing, setPlacing] = useState(false);

  const price = useMemo(() => orderPrice(weight, service), [weight, service]);
  const canPlace = address.trim().length > 3;

  const submit = () => {
    setPlacing(true);
    setTimeout(() => {
      const order = placeOrder({
        service,
        address,
        pickupDate: date,
        pickupWindow: window,
        estWeightLbs: weight,
        instructions: instructions.trim() || undefined,
      });
      setPlacing(false);
      navigation.replace('OrderConfirmed', { orderId: order.id });
    }, 900);
  };

  return (
    <Screen
      padded={false}
      bottom={
        <View>
          <Row style={{ justifyContent: 'space-between', marginBottom: spacing(3) }}>
            <Text style={type.body}>Estimated total</Text>
            <Text style={type.h2}>${price.total.toFixed(2)}</Text>
          </Row>
          <Button
            title="Confirm pickup"
            icon="checkmark-circle-outline"
            disabled={!canPlace}
            loading={placing}
            onPress={submit}
          />
        </View>
      }
    >
      <View style={{ paddingHorizontal: spacing(5) }}>
        {/* Service selection */}
        <Text style={[type.label, styles.label]}>Service</Text>
        {SERVICES.map((s) => {
          const meta = SERVICE_META[s];
          const selected = service === s;
          return (
            <Pressable
              key={s}
              onPress={() => setService(s)}
              style={[styles.service, shadow.subtle, selected && styles.serviceSelected]}
            >
              <View style={[styles.serviceIcon, selected && { backgroundColor: colors.blue }]}>
                <Ionicons name={meta.icon as any} size={22} color={selected ? colors.white : colors.blue} />
              </View>
              <View style={{ flex: 1, marginLeft: spacing(3) }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Text style={type.bodyStrong}>{meta.name}</Text>
                  <Text style={[type.smallStrong, { color: colors.blue }]}>
                    ${PRICING.perLb.toFixed(2)}/lb{meta.addOn ? ` +$${meta.addOn}` : ''}
                  </Text>
                </Row>
                <Text style={[type.small, { marginTop: 2 }]}>
                  {meta.desc} • {meta.turnaround}
                </Text>
              </View>
            </Pressable>
          );
        })}

        {/* Load size */}
        <Text style={[type.label, styles.label]}>Load size (estimate)</Text>
        <Row gap={10}>
          {SIZES.map((s) => {
            const selected = weight === s.key;
            return (
              <Pressable
                key={s.key}
                onPress={() => setWeight(s.key)}
                style={[styles.size, shadow.subtle, selected && styles.serviceSelected]}
              >
                <Text style={[type.bodyStrong, selected && { color: colors.blue }]}>{s.label}</Text>
                <Text style={[type.small, { fontSize: 11, marginTop: 2, textAlign: 'center' }]}>{s.desc}</Text>
              </Pressable>
            );
          })}
        </Row>
        <Text style={[type.small, { marginTop: spacing(2) }]}>
          Final price is based on actual weight at pickup ({PRICING.minLbs} lb minimum).
        </Text>

        {/* Address */}
        <Text style={[type.label, styles.label]}>Pickup address</Text>
        <Field
          icon="location-outline"
          placeholder="Street address, apt/unit"
          value={address}
          onChangeText={setAddress}
        />

        {/* Date & time */}
        <Text style={[type.label, styles.label]}>Pickup day</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {DATES.map((d) => (
            <Chip key={d} label={d} selected={date === d} onPress={() => setDate(d)} />
          ))}
        </ScrollView>

        <Text style={[type.label, styles.label]}>Time window</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {WINDOWS.map((w) => (
            <Chip key={w} label={w} selected={window === w} onPress={() => setWindow(w)} />
          ))}
        </View>

        {/* Instructions */}
        <Text style={[type.label, styles.label]}>Special instructions</Text>
        <Field
          icon="chatbubble-ellipses-outline"
          placeholder="Gate codes, detergent preferences, delicates…"
          value={instructions}
          onChangeText={setInstructions}
          multiline
        />

        {/* Price breakdown */}
        <View style={[styles.priceBox, shadow.subtle]}>
          <PriceLine label={`${SERVICE_META[service].name} (~${weight} lbs)`} value={price.subtotal} />
          <PriceLine label="Pickup & delivery" value={price.deliveryFee} free={price.deliveryFee === 0} />
          {price.deliveryFee > 0 && (
            <Text style={[type.small, { color: colors.limeDark, marginTop: 2 }]}>
              💡 Orders over ${PRICING.freeDeliveryOver} get free delivery
            </Text>
          )}
          <View style={styles.priceDivider} />
          <PriceLine label="Estimated total" value={price.total} bold />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: spacing(6), marginBottom: spacing(3) },
  service: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radius.lg,
    padding: spacing(3.5),
    marginBottom: spacing(2.5),
  },
  serviceSelected: { borderColor: colors.blue, backgroundColor: colors.blueSofter },
  serviceIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  size: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radius.lg,
    paddingVertical: spacing(3.5),
    paddingHorizontal: spacing(1),
  },
  priceBox: {
    backgroundColor: colors.bgSubtle,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginTop: spacing(6),
  },
  priceDivider: { height: 1, backgroundColor: colors.line, marginVertical: spacing(2) },
});
