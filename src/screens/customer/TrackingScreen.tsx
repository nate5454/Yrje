import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';
import Button from '../../components/Button';
import { TrackSteps, WasherRow } from '../../components/OrderBits';
import { Row, Screen } from '../../components/UI';
import { HOME_COORD, MAP_REGION, WASHER_COORD } from '../../data/mock';
import { STATUS_META, statusIndex } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

// Demo mode: statuses advance automatically to simulate the live order feed.
const DEMO_ADVANCE_MS = 7000;

export default function TrackingScreen({ navigation, route }: RootScreenProps<'Tracking'>) {
  const order = useStore((s) => s.orders.find((o) => o.id === route.params.orderId));
  const advanceOrder = useStore((s) => s.advanceOrder);
  const progress = useRef(new Animated.Value(0)).current;

  const idx = order ? statusIndex(order.status) : 0;
  const delivered = order?.status === 'delivered';

  useEffect(() => {
    if (!order || delivered) return;
    const t = setInterval(() => advanceOrder(order.id), DEMO_ADVANCE_MS);
    return () => clearInterval(t);
  }, [order?.id, delivered, advanceOrder, order]);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: Math.min(idx / 8, 1),
      duration: 800,
      useNativeDriver: false,
    }).start();
  }, [idx, progress]);

  useEffect(() => {
    if (delivered && order) {
      const t = setTimeout(() => navigation.replace('OrderComplete', { orderId: order.id }), 1200);
      return () => clearTimeout(t);
    }
  }, [delivered, order, navigation]);

  // Washer moves toward home as the order progresses
  const washerPos = useMemo(() => {
    const f = Math.min(idx / 8, 1);
    return {
      latitude: WASHER_COORD.latitude + (HOME_COORD.latitude - WASHER_COORD.latitude) * f,
      longitude: WASHER_COORD.longitude + (HOME_COORD.longitude - WASHER_COORD.longitude) * f,
    };
  }, [idx]);

  if (!order) return null;

  return (
    <Screen padded={false} scroll edges={['top']}>
      {/* Live map */}
      <View style={[styles.mapWrap, shadow.card]}>
        <MapView
          style={StyleSheet.absoluteFill}
          initialRegion={MAP_REGION}
          scrollEnabled={false}
          pitchEnabled={false}
          {...(Platform.OS === 'web' ? {} : {})}
        >
          <Marker coordinate={HOME_COORD} title="You">
            <View style={styles.homePin}>
              <Ionicons name="home" size={16} color={colors.white} />
            </View>
          </Marker>
          <Marker coordinate={washerPos} title={order.washer?.name ?? 'Washer'}>
            <View style={styles.washerPin}>
              <Text style={{ fontSize: 18 }}>{order.washer?.photo ?? '🧺'}</Text>
            </View>
          </Marker>
          <Polyline
            coordinates={[washerPos, HOME_COORD]}
            strokeColor={colors.blue}
            strokeWidth={3}
            lineDashPattern={[8, 6]}
          />
        </MapView>
        {order.etaMinutes != null && !delivered && (
          <View style={[styles.etaBadge, shadow.raised]}>
            <Ionicons name="time-outline" size={15} color={colors.blue} />
            <Text style={[type.smallStrong, { color: colors.primary }]}>
              ETA {Math.max(order.etaMinutes - idx * 2, 3)} min
            </Text>
          </View>
        )}
      </View>

      <View style={{ paddingHorizontal: spacing(5) }}>
        {/* Live status headline */}
        <Row style={{ justifyContent: 'space-between', marginTop: spacing(5) }}>
          <View style={{ flex: 1 }}>
            <Text style={type.h2}>{STATUS_META[order.status].customerLabel}</Text>
            <Text style={[type.small, { marginTop: 3 }]}>
              Order {order.id} • {order.actualWeightLbs ?? order.estWeightLbs} lbs
            </Text>
          </View>
          <View style={styles.livePill}>
            <View style={styles.liveDot} />
            <Text style={[type.small, { color: colors.success, fontWeight: '700' }]}>LIVE</Text>
          </View>
        </Row>

        {/* Washer card */}
        <View style={[styles.washerCard, shadow.card]}>
          <WasherRow order={order} />
          <Row gap={10} style={{ marginTop: spacing(2) }}>
            <Button title="Message" variant="secondary" small icon="chatbubble-outline" style={{ flex: 1 }} />
            <Button title="Call" variant="secondary" small icon="call-outline" style={{ flex: 1 }} />
          </Row>
        </View>

        {/* Steps */}
        <Text style={[type.label, { marginTop: spacing(6), marginBottom: spacing(3) }]}>Order progress</Text>
        <TrackSteps status={order.status} />

        <Button
          title="Need help with this order?"
          variant="ghost"
          icon="help-buoy-outline"
          style={{ marginTop: spacing(2) }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mapWrap: {
    height: 260,
    margin: spacing(4),
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.blueSoft,
  },
  homePin: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: colors.white,
  },
  washerPin: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: colors.blue,
  },
  etaBadge: {
    position: 'absolute',
    top: 14,
    right: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.successSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.success },
  washerCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginTop: spacing(4),
  },
});
