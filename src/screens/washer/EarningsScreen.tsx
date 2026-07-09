import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Card, Row, Screen } from '../../components/UI';
import { PAYOUTS, WEEKLY_EARNINGS } from '../../data/mock';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';

export default function EarningsScreen() {
  const [range, setRange] = useState<'week' | 'month'>('week');
  const weekTotal = WEEKLY_EARNINGS.reduce((a, b) => a + b.amount, 0);
  const max = Math.max(...WEEKLY_EARNINGS.map((d) => d.amount));

  return (
    <Screen>
      <Text style={[type.h1, { marginTop: spacing(2) }]}>Earnings</Text>

      {/* Balance card */}
      <LinearGradient
        colors={[colors.primary, colors.blue]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.balance, shadow.raised]}
      >
        <Text style={[type.small, { color: '#CFE6F5' }]}>Current balance</Text>
        <Text style={[type.hero, { color: colors.white, fontSize: 40, marginTop: 4 }]}>$168.25</Text>
        <Row style={{ justifyContent: 'space-between', marginTop: spacing(4) }}>
          <View>
            <Text style={[type.small, { color: '#CFE6F5' }]}>Pending payout</Text>
            <Text style={[type.bodyStrong, { color: colors.white }]}>$168.25 • Fri</Text>
          </View>
          <Pressable style={styles.cashOut}>
            <Text style={[type.smallStrong, { color: colors.primary }]}>Cash out now</Text>
          </Pressable>
        </Row>
      </LinearGradient>

      {/* Stats */}
      <Row gap={10} style={{ marginTop: spacing(4) }}>
        <StatBox label="This week" value={`$${weekTotal}`} />
        <StatBox label="Jobs done" value="9" />
        <StatBox label="Avg / job" value={`$${(weekTotal / 9).toFixed(0)}`} />
      </Row>

      {/* Chart */}
      <Card style={{ marginTop: spacing(4) }}>
        <Row style={{ justifyContent: 'space-between', marginBottom: spacing(4) }}>
          <Text style={type.h3}>Activity</Text>
          <Row style={styles.rangeWrap}>
            {(['week', 'month'] as const).map((r) => (
              <Pressable
                key={r}
                onPress={() => setRange(r)}
                style={[styles.rangeTab, range === r && { backgroundColor: colors.blue }]}
              >
                <Text
                  style={[
                    type.small,
                    { fontWeight: '700', color: range === r ? colors.white : colors.inkSoft },
                  ]}
                >
                  {r === 'week' ? 'Week' : 'Month'}
                </Text>
              </Pressable>
            ))}
          </Row>
        </Row>

        <Row style={{ alignItems: 'flex-end', justifyContent: 'space-between', height: 140 }}>
          {WEEKLY_EARNINGS.map((d, i) => {
            const scale = range === 'week' ? 1 : 0.8 + ((i * 7) % 5) / 10;
            const h = Math.max((d.amount * scale) / max, 0.08);
            const top = d.amount === max && range === 'week';
            return (
              <View key={d.day} style={{ alignItems: 'center', flex: 1 }}>
                <Text style={[type.small, { fontSize: 10, marginBottom: 4 }]}>
                  ${Math.round(d.amount * scale)}
                </Text>
                <View
                  style={[
                    styles.bar,
                    { height: 100 * h, backgroundColor: top ? colors.lime : colors.blueSoft },
                  ]}
                />
                <Text style={[type.small, { fontSize: 11, marginTop: 6 }]}>{d.day}</Text>
              </View>
            );
          })}
        </Row>
      </Card>

      {/* Payout history */}
      <Text style={[type.label, { marginTop: spacing(6), marginBottom: spacing(3) }]}>Payout history</Text>
      {PAYOUTS.map((p) => (
        <Card key={p.id} style={{ marginBottom: spacing(2.5) }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <View>
              <Text style={type.bodyStrong}>{p.label}</Text>
              <Text style={type.small}>{p.date} • Direct deposit</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={type.bodyStrong}>${p.amount.toFixed(2)}</Text>
              <Text style={[type.small, { color: colors.success, fontWeight: '700' }]}>
                {p.status === 'paid' ? 'Paid' : 'Pending'}
              </Text>
            </View>
          </Row>
        </Card>
      ))}
    </Screen>
  );
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <View style={[styles.stat, shadow.card]}>
      <Text style={type.h3}>{value}</Text>
      <Text style={[type.small, { marginTop: 2 }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  balance: {
    borderRadius: radius.xl,
    padding: spacing(5),
    marginTop: spacing(4),
  },
  cashOut: {
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  stat: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing(3.5),
    alignItems: 'center',
  },
  rangeWrap: {
    backgroundColor: colors.bgSubtle,
    borderRadius: radius.pill,
    padding: 3,
  },
  rangeTab: {
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  bar: {
    width: 26,
    borderRadius: 8,
  },
});
