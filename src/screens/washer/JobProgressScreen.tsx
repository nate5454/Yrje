import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Button from '../../components/Button';
import { Card, Row, Screen } from '../../components/UI';
import { OrderStatus, statusIndex } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

const STAGES: { status: OrderStatus; label: string; icon: string; tip: string }[] = [
  { status: 'washing', label: 'Washing', icon: 'water', tip: 'Cold wash unless instructed otherwise' },
  { status: 'drying', label: 'Drying', icon: 'sunny', tip: 'Check tags — some items may be hang-dry' },
  { status: 'folding', label: 'Folding', icon: 'albums', tip: 'Fold neatly, group by type' },
  { status: 'ready', label: 'Ready', icon: 'checkmark-circle', tip: 'Bag it up for delivery' },
];

export default function JobProgressScreen({ navigation, route }: RootScreenProps<'JobProgress'>) {
  const order = useStore((s) => s.orders.find((o) => o.id === route.params.orderId));
  const setOrderStatus = useStore((s) => s.setOrderStatus);

  if (!order) return null;
  const idx = statusIndex(order.status);
  const readyIdx = statusIndex('ready');

  const setStage = (status: OrderStatus) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    setOrderStatus(order.id, status);
  };

  return (
    <Screen
      bottom={
        <Button
          title="Laundry is ready — continue"
          icon="arrow-forward"
          disabled={idx < readyIdx}
          onPress={() => navigation.replace('JobReady', { orderId: order.id })}
        />
      }
    >
      <Text style={[type.h1, { marginTop: spacing(2) }]}>Order in progress</Text>
      <Text style={[type.body, { marginTop: spacing(2) }]}>
        Update each stage as you go — {order.customerName ?? 'the customer'} sees these updates live.
      </Text>

      <Card tint={colors.blueSofter} style={{ marginTop: spacing(4) }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Text style={type.bodyStrong}>
            {order.id} • {order.actualWeightLbs ?? order.estWeightLbs} lbs • {order.bagCount ?? 1} bags
          </Text>
          <Text style={[type.smallStrong, { color: colors.limeDark }]}>
            +${((order.actualWeightLbs ?? order.estWeightLbs) * 2 * 0.75).toFixed(2)}
          </Text>
        </Row>
        {order.instructions && (
          <Text style={[type.small, { marginTop: 6 }]}>📝 {order.instructions}</Text>
        )}
      </Card>

      <Text style={[type.label, { marginTop: spacing(6), marginBottom: spacing(3) }]}>Status</Text>
      {STAGES.map((stage) => {
        const stageIdx = statusIndex(stage.status);
        const done = idx >= stageIdx;
        const isNext = !done && idx === stageIdx - 1;
        return (
          <Pressable
            key={stage.status}
            disabled={!isNext && !done}
            onPress={() => isNext && setStage(stage.status)}
            style={[
              styles.stage,
              shadow.subtle,
              done && styles.stageDone,
              isNext && styles.stageNext,
            ]}
          >
            <View
              style={[
                styles.stageIcon,
                done && { backgroundColor: colors.success },
                isNext && { backgroundColor: colors.blue },
              ]}
            >
              <Ionicons
                name={done ? 'checkmark' : (stage.icon as any)}
                size={22}
                color={done || isNext ? colors.white : colors.inkFaint}
              />
            </View>
            <View style={{ flex: 1, marginLeft: spacing(3) }}>
              <Text style={[type.bodyStrong, !done && !isNext && { color: colors.inkFaint }]}>
                {stage.label}
              </Text>
              <Text style={[type.small, { marginTop: 2 }]}>{stage.tip}</Text>
            </View>
            {isNext && (
              <View style={styles.tapBadge}>
                <Text style={[type.small, { color: colors.white, fontWeight: '700', fontSize: 11 }]}>
                  TAP WHEN DONE
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  stage: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginBottom: spacing(3),
  },
  stageDone: { borderColor: colors.success, backgroundColor: colors.successSoft },
  stageNext: { borderColor: colors.blue },
  stageIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.bgSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tapBadge: {
    backgroundColor: colors.blue,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});
