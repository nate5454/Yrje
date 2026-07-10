import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Button from '../../components/Button';
import { Row, Screen } from '../../components/UI';
import { SERVICE_META } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

export default function OrderConfirmedScreen({ navigation, route }: RootScreenProps<'OrderConfirmed'>) {
  const order = useStore((s) => s.orders.find((o) => o.id === route.params.orderId));
  const pop = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    Animated.sequence([
      Animated.spring(pop, { toValue: 1, useNativeDriver: true, speed: 6, bounciness: 14 }),
      Animated.timing(fade, { toValue: 1, duration: 400, useNativeDriver: true }),
    ]).start();
  }, [pop, fade]);

  if (!order) return null;

  return (
    <Screen scroll={false} edges={['top', 'bottom']}>
      <View style={styles.center}>
        <Animated.View style={[styles.checkWrap, shadow.raised, { transform: [{ scale: pop }] }]}>
          <Ionicons name="checkmark" size={64} color={colors.white} />
        </Animated.View>

        <Animated.View style={{ opacity: fade, alignItems: 'center' }}>
          <Text style={[type.h1, { marginTop: spacing(7), textAlign: 'center' }]}>
            Pickup scheduled! 🎉
          </Text>
          <Text style={[type.body, { marginTop: spacing(2), textAlign: 'center' }]}>
            {order.washer?.name ?? 'Your washer'} will pick up your laundry{' '}
            {order.pickupDate.toLowerCase() === 'today' ? 'today' : order.pickupDate} between{' '}
            {order.pickupWindow}.
          </Text>

          <View style={[styles.summary, shadow.card]}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Text style={type.small}>Order</Text>
              <Text style={type.smallStrong}>{order.id}</Text>
            </Row>
            <Row style={{ justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={type.small}>Service</Text>
              <Text style={type.smallStrong}>{SERVICE_META[order.service].name}</Text>
            </Row>
            <Row style={{ justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={type.small}>Pickup</Text>
              <Text style={type.smallStrong}>
                {order.pickupDate} • {order.pickupWindow}
              </Text>
            </Row>
            <Row style={{ justifyContent: 'space-between', marginTop: 8 }}>
              <Text style={type.small}>Estimated total</Text>
              <Text style={type.smallStrong}>${order.total.toFixed(2)}</Text>
            </Row>
          </View>
        </Animated.View>
      </View>

      <View style={{ paddingBottom: spacing(4) }}>
        <Button
          title="Track your order"
          icon="navigate-outline"
          onPress={() => navigation.replace('Tracking', { orderId: order.id })}
        />
        <Button
          title="Back to home"
          variant="ghost"
          onPress={() => navigation.popToTop()}
          style={{ marginTop: spacing(2) }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  checkWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summary: {
    alignSelf: 'stretch',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginTop: spacing(6),
    minWidth: 300,
  },
});
