import React from 'react';
import { Text, View } from 'react-native';
import Button from '../../components/Button';
import { PriceLine, StatusPill, WasherRow } from '../../components/OrderBits';
import { Card, Row, Screen, Stars } from '../../components/UI';
import { SERVICE_META } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

export default function OrderDetailScreen({ navigation, route }: RootScreenProps<'OrderDetail'>) {
  const order = useStore((s) => s.orders.find((o) => o.id === route.params.orderId));
  if (!order) return null;

  const meta = SERVICE_META[order.service];

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between', marginTop: spacing(2) }}>
        <View>
          <Text style={type.h1}>{meta.name}</Text>
          <Text style={[type.small, { marginTop: 3 }]}>
            {order.id} • {order.pickupDate}
          </Text>
        </View>
        <StatusPill status={order.status} />
      </Row>

      {order.washer && (
        <Card style={{ marginTop: spacing(5) }}>
          <WasherRow order={order} />
          {order.rating ? (
            <Row gap={8} style={{ marginTop: spacing(2) }}>
              <Text style={type.small}>You rated</Text>
              <Stars rating={order.rating} size={16} />
            </Row>
          ) : null}
        </Card>
      )}

      <Card style={{ marginTop: spacing(3) }}>
        <Text style={[type.label, { marginBottom: spacing(2) }]}>Details</Text>
        <DetailRow label="Pickup address" value={order.address} />
        <DetailRow label="Pickup window" value={`${order.pickupDate} • ${order.pickupWindow}`} />
        <DetailRow label="Weight" value={`${order.actualWeightLbs ?? order.estWeightLbs} lbs`} />
        {order.bagCount ? <DetailRow label="Bags" value={`${order.bagCount}`} /> : null}
        {order.instructions ? <DetailRow label="Instructions" value={order.instructions} /> : null}
      </Card>

      <Card style={{ marginTop: spacing(3) }}>
        <Text style={[type.label, { marginBottom: spacing(2) }]}>Receipt</Text>
        <PriceLine label={meta.name} value={order.subtotal} />
        <PriceLine label="Pickup & delivery" value={order.deliveryFee} free={order.deliveryFee === 0} />
        {order.tip ? <PriceLine label="Tip" value={order.tip} /> : null}
        <View style={{ height: 1, backgroundColor: colors.line, marginVertical: spacing(2) }} />
        <PriceLine label="Total" value={order.total} bold />
      </Card>

      <Button
        title="Order again"
        icon="refresh"
        style={{ marginTop: spacing(6) }}
        onPress={() => navigation.navigate('PlaceOrder', { service: order.service })}
      />
      <Button title="Get help with this order" variant="ghost" style={{ marginTop: spacing(2) }} />
    </Screen>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <Row style={{ justifyContent: 'space-between', paddingVertical: 6, alignItems: 'flex-start' }}>
      <Text style={[type.small, { width: 120 }]}>{label}</Text>
      <Text style={[type.smallStrong, { flex: 1, textAlign: 'right' }]}>{value}</Text>
    </Row>
  );
}
