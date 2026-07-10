import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Button from '../../components/Button';
import { Card, PhotoTile, Row, Screen } from '../../components/UI';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

export default function DeliveryConfirmScreen({ navigation, route }: RootScreenProps<'DeliveryConfirm'>) {
  const order = useStore((s) => s.orders.find((o) => o.id === route.params.orderId));
  const completeDelivery = useStore((s) => s.completeDelivery);
  const [photo, setPhoto] = useState(false);
  const [done, setDone] = useState(false);

  if (!order) return null;
  const earnings = +(order.subtotal * 0.75).toFixed(2);

  const complete = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    completeDelivery(order.id);
    setDone(true);
  };

  if (done) {
    return (
      <Screen scroll={false} edges={['top', 'bottom']}>
        <View style={styles.center}>
          <View style={[styles.badge, shadow.raised]}>
            <Ionicons name="cash-outline" size={52} color={colors.white} />
          </View>
          <Text style={[type.h1, { marginTop: spacing(6) }]}>Job complete! 💪</Text>
          <Text style={[type.hero, { color: colors.limeDark, marginTop: spacing(3) }]}>
            +${earnings.toFixed(2)}
          </Text>
          <Text style={[type.body, { marginTop: spacing(2), textAlign: 'center' }]}>
            Added to your balance. Tips from {order.customerName ?? 'the customer'} will land here
            too.
          </Text>
        </View>
        <View style={{ paddingBottom: spacing(4) }}>
          <Button
            title="Find your next job"
            variant="lime"
            icon="search"
            onPress={() => navigation.popToTop()}
          />
        </View>
      </Screen>
    );
  }

  return (
    <Screen
      bottom={
        <Button
          title="Complete delivery"
          icon="checkmark-circle-outline"
          disabled={!photo}
          onPress={complete}
        />
      }
    >
      <Text style={[type.h1, { marginTop: spacing(2) }]}>Confirm delivery</Text>
      <Text style={[type.body, { marginTop: spacing(2) }]}>
        Leave the bags at the door and snap a photo — it&apos;s proof of delivery for you and a
        nice moment for the customer.
      </Text>

      <Card tint={colors.blueSofter} style={{ marginTop: spacing(4) }}>
        <Row gap={8}>
          <Ionicons name="location" size={18} color={colors.blue} />
          <Text style={[type.bodyStrong, { flex: 1 }]}>{order.address}</Text>
        </Row>
      </Card>

      <Text style={[type.label, { marginTop: spacing(6), marginBottom: spacing(3) }]}>
        Photo at the door
      </Text>
      <Row gap={10}>
        <PhotoTile label="Take delivery photo" captured={photo} onPress={() => setPhoto(true)} />
      </Row>

      <Card style={{ marginTop: spacing(6) }}>
        <Text style={[type.label, { marginBottom: spacing(2) }]}>You&apos;re about to earn</Text>
        <Text style={[type.h1, { color: colors.limeDark }]}>${earnings.toFixed(2)}</Text>
        <Text style={[type.small, { marginTop: 4 }]}>75% of ${order.subtotal.toFixed(2)} order • paid out weekly</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing(6) },
  badge: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
