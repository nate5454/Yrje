import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Text, View } from 'react-native';
import Button from '../../components/Button';
import { OrderCard } from '../../components/OrderBits';
import { EmptyState, Screen } from '../../components/UI';
import { statusIndex } from '../../data/types';
import { useStore } from '../../store/useStore';
import { spacing, type } from '../../theme/theme';
import { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function ActivityScreen() {
  const navigation = useNavigation<Nav>();
  const orders = useStore((s) => s.orders);
  const active = orders.filter((o) => o.status !== 'delivered' && statusIndex(o.status) >= 0);
  const past = orders.filter((o) => o.status === 'delivered');

  return (
    <Screen>
      <Text style={[type.h1, { marginTop: spacing(2) }]}>Your orders</Text>

      {orders.length === 0 && (
        <EmptyState
          icon="basket-outline"
          title="No orders yet"
          message="When you schedule your first pickup, it'll show up here with live tracking."
        >
          <Button title="Schedule a pickup" onPress={() => navigation.navigate('PlaceOrder')} />
        </EmptyState>
      )}

      {active.length > 0 && (
        <>
          <Text style={[type.label, { marginTop: spacing(5), marginBottom: spacing(3) }]}>In progress</Text>
          {active.map((o) => (
            <OrderCard key={o.id} order={o} onPress={() => navigation.navigate('Tracking', { orderId: o.id })} />
          ))}
        </>
      )}

      {past.length > 0 && (
        <>
          <Text style={[type.label, { marginTop: spacing(5), marginBottom: spacing(3) }]}>Past orders</Text>
          {past.map((o) => (
            <OrderCard key={o.id} order={o} onPress={() => navigation.navigate('OrderDetail', { orderId: o.id })} />
          ))}
        </>
      )}

      {orders.length > 0 && <View style={{ height: spacing(4) }} />}
    </Screen>
  );
}
