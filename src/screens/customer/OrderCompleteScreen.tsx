import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Button from '../../components/Button';
import { Avatar, Row, Screen, Stars } from '../../components/UI';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

const TIPS = [0, 3, 5, 8];

export default function OrderCompleteScreen({ navigation, route }: RootScreenProps<'OrderComplete'>) {
  const order = useStore((s) => s.orders.find((o) => o.id === route.params.orderId));
  const rateOrder = useStore((s) => s.rateOrder);
  const [rating, setRating] = useState(0);
  const [tip, setTip] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (!order) return null;

  const submit = () => {
    rateOrder(order.id, rating, tip);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setSubmitted(true);
    setTimeout(() => navigation.popToTop(), 1400);
  };

  if (submitted) {
    return (
      <Screen scroll={false} edges={['top', 'bottom']}>
        <View style={styles.center}>
          <View style={[styles.thanksBadge, shadow.raised]}>
            <Ionicons name="heart" size={54} color={colors.white} />
          </View>
          <Text style={[type.h1, { marginTop: spacing(6) }]}>Thanks, you&apos;re all set!</Text>
          <Text style={[type.body, { marginTop: spacing(2), textAlign: 'center' }]}>
            {order.washer?.name ?? 'Your washer'} appreciates the {rating}-star rating
            {tip > 0 ? ` and the $${tip} tip` : ''}. See you next laundry day! 🧺
          </Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen edges={['top', 'bottom']}>
      <View style={{ alignItems: 'center', marginTop: spacing(6) }}>
        {/* Delivery photo (simulated) */}
        <View style={[styles.photo, shadow.card]}>
          <Text style={{ fontSize: 64 }}>🧺</Text>
          <View style={styles.photoBadge}>
            <Ionicons name="camera" size={13} color={colors.white} />
            <Text style={[type.small, { color: colors.white, fontWeight: '700', fontSize: 11 }]}>
              Delivery photo
            </Text>
          </View>
        </View>

        <Text style={[type.h1, { marginTop: spacing(6), textAlign: 'center' }]}>
          Delivered fresh! 🎉
        </Text>
        <Text style={[type.body, { marginTop: spacing(2), textAlign: 'center' }]}>
          {order.actualWeightLbs ?? order.estWeightLbs} lbs washed, folded & delivered to{'\n'}
          {order.address}
        </Text>

        {/* Rate washer */}
        <View style={[styles.rateCard, shadow.card]}>
          <Row gap={12}>
            <Avatar emoji={order.washer?.photo ?? '🧺'} size={56} />
            <View style={{ flex: 1 }}>
              <Text style={type.bodyStrong}>How was {order.washer?.name ?? 'your washer'}?</Text>
              <Text style={type.small}>Your rating helps keep quality high</Text>
            </View>
          </Row>
          <View style={{ alignItems: 'center', marginVertical: spacing(4) }}>
            <Stars rating={rating} onChange={setRating} size={40} />
          </View>

          <Text style={[type.smallStrong, { marginBottom: spacing(2) }]}>Add a tip? 100% goes to them</Text>
          <Row gap={8}>
            {TIPS.map((t) => (
              <Pressable
                key={t}
                onPress={() => setTip(t)}
                style={[styles.tipChip, tip === t && { backgroundColor: colors.blue, borderColor: colors.blue }]}
              >
                <Text style={[type.bodyStrong, { color: tip === t ? colors.white : colors.inkSoft }]}>
                  {t === 0 ? 'No tip' : `$${t}`}
                </Text>
              </Pressable>
            ))}
          </Row>
        </View>
      </View>

      <View style={{ marginTop: spacing(6) }}>
        <Button title="Submit rating" disabled={rating === 0} onPress={submit} />
        <Button
          title="Order again"
          variant="secondary"
          icon="refresh"
          style={{ marginTop: spacing(2) }}
          onPress={() => {
            navigation.popToTop();
            navigation.navigate('PlaceOrder', { service: order.service });
          }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing(6) },
  thanksBadge: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.pink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: {
    width: 180,
    height: 140,
    borderRadius: radius.lg,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoBadge: {
    position: 'absolute',
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(18,40,58,0.75)',
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  rateCard: {
    alignSelf: 'stretch',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginTop: spacing(6),
  },
  tipChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.white,
  },
});
