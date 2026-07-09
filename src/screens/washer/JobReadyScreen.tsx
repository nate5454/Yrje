import React, { useState } from 'react';
import { Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Button from '../../components/Button';
import { Card, PhotoTile, Row, Screen } from '../../components/UI';
import { useStore } from '../../store/useStore';
import { colors, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

export default function JobReadyScreen({ navigation, route }: RootScreenProps<'JobReady'>) {
  const order = useStore((s) => s.orders.find((o) => o.id === route.params.orderId));
  const setOrderStatus = useStore((s) => s.setOrderStatus);
  const [photo, setPhoto] = useState(false);

  if (!order) return null;

  const startDelivery = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    setOrderStatus(order.id, 'out_for_delivery');
    navigation.replace('DeliveryConfirm', { orderId: order.id });
  };

  return (
    <Screen
      bottom={<Button title="Start delivery" icon="car-outline" disabled={!photo} onPress={startDelivery} />}
    >
      <Text style={[type.h1, { marginTop: spacing(2) }]}>Fresh & folded ✨</Text>
      <Text style={[type.body, { marginTop: spacing(2) }]}>
        Take a photo of the finished laundry — {order.customerName ?? 'the customer'} gets it as a
        quality confirmation before delivery.
      </Text>

      <Text style={[type.label, { marginTop: spacing(6), marginBottom: spacing(3) }]}>
        Finished laundry photo
      </Text>
      <Row gap={10}>
        <PhotoTile label="Photo of folded laundry" captured={photo} onPress={() => setPhoto(true)} />
      </Row>

      <Card tint={colors.blueSofter} style={{ marginTop: spacing(6) }}>
        <Text style={[type.label, { marginBottom: spacing(2) }]}>Delivery details</Text>
        <Row style={{ justifyContent: 'space-between', paddingVertical: 4 }}>
          <Text style={type.body}>Deliver to</Text>
          <Text style={[type.bodyStrong, { flex: 1, textAlign: 'right' }]}>{order.address}</Text>
        </Row>
        <Row style={{ justifyContent: 'space-between', paddingVertical: 4 }}>
          <Text style={type.body}>Load</Text>
          <Text style={type.bodyStrong}>
            {order.actualWeightLbs ?? order.estWeightLbs} lbs • {order.bagCount ?? 1} bags
          </Text>
        </Row>
        <Row style={{ justifyContent: 'space-between', paddingVertical: 4 }}>
          <Text style={type.body}>Payout on completion</Text>
          <Text style={[type.bodyStrong, { color: colors.limeDark }]}>
            +${(order.subtotal * 0.75).toFixed(2)}
          </Text>
        </Row>
      </Card>

      <View style={{ height: spacing(4) }} />
    </Screen>
  );
}
