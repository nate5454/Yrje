import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, EmptyState, Row, Screen } from '../../components/UI';
import { SERVICE_META } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, radius, spacing, type } from '../../theme/theme';

export default function WasherHistoryScreen() {
  const orders = useStore((s) => s.orders);
  const completed = orders.filter((o) => o.status === 'delivered');

  return (
    <Screen>
      <Text style={[type.h1, { marginTop: spacing(2) }]}>Job history</Text>

      <Row gap={10} style={{ marginTop: spacing(4) }}>
        <View style={styles.summary}>
          <Text style={type.h3}>{completed.length + 852}</Text>
          <Text style={type.small}>Jobs completed</Text>
        </View>
        <View style={styles.summary}>
          <Row gap={4}>
            <Ionicons name="star" size={16} color={colors.yellow} />
            <Text style={type.h3}>4.9</Text>
          </Row>
          <Text style={type.small}>Average rating</Text>
        </View>
      </Row>

      <Text style={[type.label, { marginTop: spacing(6), marginBottom: spacing(3) }]}>Recent jobs</Text>

      {completed.length === 0 && (
        <EmptyState
          icon="file-tray-outline"
          title="No jobs yet"
          message="Accept your first job and it'll show up here with your earnings."
        />
      )}

      {completed.map((o) => (
        <Card key={o.id} style={{ marginBottom: spacing(2.5) }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Row gap={10}>
              <View style={styles.svcBadge}>
                <Ionicons name={SERVICE_META[o.service].icon as any} size={18} color={colors.blue} />
              </View>
              <View>
                <Text style={type.bodyStrong}>{SERVICE_META[o.service].name}</Text>
                <Text style={type.small}>
                  {o.pickupDate} • {o.actualWeightLbs ?? o.estWeightLbs} lbs
                </Text>
              </View>
            </Row>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[type.bodyStrong, { color: colors.limeDark }]}>
                +${(o.subtotal * 0.75 + (o.tip ?? 0)).toFixed(2)}
              </Text>
              {o.rating ? (
                <Row gap={3}>
                  <Ionicons name="star" size={12} color={colors.yellow} />
                  <Text style={type.small}>{o.rating}.0</Text>
                </Row>
              ) : (
                <Text style={type.small}>Not rated</Text>
              )}
            </View>
          </Row>
          {o.tip ? (
            <View style={styles.tipStrip}>
              <Text style={[type.small, { color: colors.limeDark, fontWeight: '700' }]}>
                Includes ${o.tip.toFixed(2)} tip 💚
              </Text>
            </View>
          ) : null}
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    flex: 1,
    backgroundColor: colors.blueSofter,
    borderRadius: radius.lg,
    padding: spacing(4),
    alignItems: 'center',
    gap: 2,
  },
  svcBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipStrip: {
    backgroundColor: colors.limeSoft,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginTop: spacing(2.5),
    alignSelf: 'flex-start',
  },
});
