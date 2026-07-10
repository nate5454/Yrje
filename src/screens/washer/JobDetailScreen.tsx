import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MapView, Marker } from '../../components/AppMap';
import * as Haptics from 'expo-haptics';
import Button from '../../components/Button';
import { Card, Row, Screen } from '../../components/UI';
import { HOME_COORD, MAP_REGION } from '../../data/mock';
import { SERVICE_META } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootScreenProps } from '../../navigation/types';

export default function JobDetailScreen({ navigation, route }: RootScreenProps<'JobDetail'>) {
  const job = useStore((s) =>
    s.availableJobs.find((j) => j.id === route.params.orderId) ??
    s.orders.find((o) => o.id === route.params.orderId),
  );
  const acceptJob = useStore((s) => s.acceptJob);
  const isAvailable = useStore((s) => s.availableJobs.some((j) => j.id === route.params.orderId));

  if (!job) return null;
  const meta = SERVICE_META[job.service];
  const earnings = +(job.total * 0.75).toFixed(2);

  const accept = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    acceptJob(job.id);
    navigation.replace('PickupConfirm', { orderId: job.id });
  };

  return (
    <Screen
      padded={false}
      bottom={
        isAvailable ? (
          <View>
            <Row style={{ justifyContent: 'space-between', marginBottom: spacing(3) }}>
              <Text style={type.body}>You&apos;ll earn</Text>
              <Text style={[type.h2, { color: colors.limeDark }]}>${earnings.toFixed(2)}</Text>
            </Row>
            <Button title="Accept this job" variant="lime" icon="checkmark-circle-outline" onPress={accept} />
          </View>
        ) : (
          <Button
            title="Continue job"
            icon="arrow-forward"
            onPress={() => navigation.replace('PickupConfirm', { orderId: job.id })}
          />
        )
      }
    >
      {/* Map preview */}
      <View style={[styles.mapWrap, shadow.card]}>
        <MapView style={StyleSheet.absoluteFill} initialRegion={MAP_REGION} scrollEnabled={false}>
          <Marker coordinate={HOME_COORD} title="Pickup">
            <View style={styles.pin}>
              <Ionicons name="location" size={18} color={colors.white} />
            </View>
          </Marker>
        </MapView>
        <View style={[styles.distBadge, shadow.raised]}>
          <Ionicons name="navigate-outline" size={14} color={colors.blue} />
          <Text style={[type.smallStrong, { color: colors.primary }]}>{job.distanceMi ?? 2} mi away</Text>
        </View>
      </View>

      <View style={{ paddingHorizontal: spacing(5) }}>
        <Row style={{ justifyContent: 'space-between', marginTop: spacing(4) }}>
          <View>
            <Text style={type.h2}>{meta.name}</Text>
            <Text style={[type.small, { marginTop: 2 }]}>
              {job.id} • ~{job.estWeightLbs} lbs • {meta.turnaround}
            </Text>
          </View>
          <View style={styles.payBadge}>
            <Text style={[type.bodyStrong, { color: colors.limeDark }]}>${earnings.toFixed(2)}</Text>
          </View>
        </Row>

        <Card style={{ marginTop: spacing(4) }}>
          <Text style={[type.label, { marginBottom: spacing(2) }]}>Customer</Text>
          <Row gap={12}>
            <View style={styles.custAvatar}>
              <Text style={{ fontSize: 22 }}>🙂</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={type.bodyStrong}>{job.customerName ?? 'Customer'}</Text>
              <Text style={type.small}>{job.address}</Text>
            </View>
            <View style={styles.iconBtn}>
              <Ionicons name="chatbubble-outline" size={18} color={colors.blue} />
            </View>
          </Row>
        </Card>

        <Card style={{ marginTop: spacing(3) }}>
          <Text style={[type.label, { marginBottom: spacing(2) }]}>Pickup window</Text>
          <Row gap={8}>
            <Ionicons name="time-outline" size={18} color={colors.blue} />
            <Text style={type.bodyStrong}>
              {job.pickupDate} • {job.pickupWindow}
            </Text>
          </Row>
        </Card>

        {job.instructions && (
          <Card tint={colors.yellowSoft} style={{ marginTop: spacing(3) }}>
            <Row gap={8} style={{ alignItems: 'flex-start' }}>
              <Ionicons name="alert-circle-outline" size={18} color="#9C7A00" />
              <View style={{ flex: 1 }}>
                <Text style={[type.smallStrong, { color: '#9C7A00' }]}>Special instructions</Text>
                <Text style={[type.body, { marginTop: 2, color: colors.ink }]}>{job.instructions}</Text>
              </View>
            </Row>
          </Card>
        )}

        <Card style={{ marginTop: spacing(3) }}>
          <Text style={[type.label, { marginBottom: spacing(2) }]}>Payout breakdown</Text>
          <Row style={{ justifyContent: 'space-between', paddingVertical: 4 }}>
            <Text style={type.body}>Order total</Text>
            <Text style={type.bodyStrong}>${job.total.toFixed(2)}</Text>
          </Row>
          <Row style={{ justifyContent: 'space-between', paddingVertical: 4 }}>
            <Text style={type.body}>Your share (75%)</Text>
            <Text style={[type.bodyStrong, { color: colors.limeDark }]}>${earnings.toFixed(2)}</Text>
          </Row>
          <Text style={[type.small, { marginTop: 4 }]}>Tips are yours, 100%. Paid out weekly.</Text>
        </Card>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  mapWrap: {
    height: 200,
    margin: spacing(4),
    borderRadius: radius.xl,
    overflow: 'hidden',
    backgroundColor: colors.blueSoft,
  },
  pin: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.pink,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2.5,
    borderColor: colors.white,
  },
  distBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  payBadge: {
    backgroundColor: colors.limeSoft,
    borderRadius: radius.md,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  custAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.pinkSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
