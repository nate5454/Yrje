import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  Order,
  OrderStatus,
  SERVICE_META,
  STATUS_META,
  statusIndex,
} from '../data/types';
import { colors, radius, spacing, type } from '../theme/theme';
import { Avatar, Card, Row } from './UI';

/* ---------- Status pill ---------- */

export function StatusPill({ status }: { status: OrderStatus }) {
  const delivered = status === 'delivered';
  const bg = delivered ? colors.successSoft : colors.yellowSoft;
  const fg = delivered ? colors.success : '#9C7A00';
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      <Text style={[type.small, { color: fg, fontWeight: '700' }]}>
        {STATUS_META[status].customerLabel}
      </Text>
    </View>
  );
}

/* ---------- Customer-facing tracking steps (condensed) ---------- */

const TRACK_STEPS: { label: string; icon: string; upto: OrderStatus }[] = [
  { label: 'Washer assigned', icon: 'person-circle-outline', upto: 'washer_assigned' },
  { label: 'Pickup', icon: 'cube-outline', upto: 'picked_up' },
  { label: 'Washing', icon: 'water-outline', upto: 'ready' },
  { label: 'Delivery', icon: 'home-outline', upto: 'delivered' },
];

export function TrackSteps({ status }: { status: OrderStatus }) {
  const idx = statusIndex(status);
  return (
    <View style={{ marginVertical: spacing(2) }}>
      {TRACK_STEPS.map((step, i) => {
        const stepIdx = statusIndex(step.upto);
        const done = idx >= stepIdx;
        const current = !done && (i === 0 || idx >= statusIndex(TRACK_STEPS[i - 1].upto));
        return (
          <Row key={step.label} style={{ alignItems: 'flex-start' }}>
            <View style={{ alignItems: 'center', width: 40 }}>
              <View
                style={[
                  styles.stepDot,
                  done && { backgroundColor: colors.success, borderColor: colors.success },
                  current && { borderColor: colors.blue, backgroundColor: colors.blueSoft },
                ]}
              >
                <Ionicons
                  name={done ? 'checkmark' : (step.icon as any)}
                  size={16}
                  color={done ? colors.white : current ? colors.blue : colors.inkFaint}
                />
              </View>
              {i < TRACK_STEPS.length - 1 && (
                <View style={[styles.stepLine, done && { backgroundColor: colors.success }]} />
              )}
            </View>
            <View style={{ flex: 1, paddingBottom: i < TRACK_STEPS.length - 1 ? spacing(5) : 0, paddingTop: 4 }}>
              <Text
                style={[
                  type.bodyStrong,
                  { color: done ? colors.ink : current ? colors.blue : colors.inkFaint },
                ]}
              >
                {step.label}
              </Text>
              {current && (
                <Text style={[type.small, { marginTop: 2 }]}>{STATUS_META[status].customerLabel}…</Text>
              )}
            </View>
          </Row>
        );
      })}
    </View>
  );
}

/* ---------- Order summary card (history rows etc.) ---------- */

export function OrderCard({ order, onPress }: { order: Order; onPress?: () => void }) {
  const meta = SERVICE_META[order.service];
  return (
    <Card onPress={onPress} style={{ marginBottom: spacing(3) }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Row gap={12}>
          <View style={styles.serviceBadge}>
            <Ionicons name={meta.icon as any} size={22} color={colors.blue} />
          </View>
          <View>
            <Text style={type.bodyStrong}>{meta.name}</Text>
            <Text style={type.small}>
              {order.pickupDate} • {order.actualWeightLbs ?? order.estWeightLbs} lbs
            </Text>
          </View>
        </Row>
        <View style={{ alignItems: 'flex-end', gap: 6 }}>
          <Text style={type.bodyStrong}>${order.total.toFixed(2)}</Text>
          <StatusPill status={order.status} />
        </View>
      </Row>
    </Card>
  );
}

/* ---------- Washer identity row ---------- */

export function WasherRow({ order }: { order: Order }) {
  if (!order.washer) return null;
  const w = order.washer;
  return (
    <Row gap={12} style={{ paddingVertical: spacing(2) }}>
      <Avatar emoji={w.photo} />
      <View style={{ flex: 1 }}>
        <Text style={type.bodyStrong}>{w.name}</Text>
        <Text style={type.small}>{w.vehicle}</Text>
      </View>
      <View style={styles.ratingBadge}>
        <Ionicons name="star" size={13} color="#9C7A00" />
        <Text style={[type.small, { color: '#9C7A00', fontWeight: '700', marginLeft: 3 }]}>
          {w.rating.toFixed(1)}
        </Text>
      </View>
    </Row>
  );
}

/* ---------- Price line ---------- */

export function PriceLine({ label, value, bold, free }: { label: string; value: number; bold?: boolean; free?: boolean }) {
  return (
    <Row style={{ justifyContent: 'space-between', paddingVertical: 5 }}>
      <Text style={bold ? type.h3 : type.body}>{label}</Text>
      {free ? (
        <Text style={[type.bodyStrong, { color: colors.success }]}>FREE</Text>
      ) : (
        <Text style={bold ? type.h3 : type.bodyStrong}>${value.toFixed(2)}</Text>
      )}
    </Row>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.pill,
  },
  stepDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.line,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLine: {
    width: 2,
    flex: 1,
    minHeight: 26,
    backgroundColor: colors.line,
    marginVertical: 2,
  },
  serviceBadge: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.yellowSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
});
