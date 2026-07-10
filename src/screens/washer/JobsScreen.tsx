import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import Button from '../../components/Button';
import { Card, EmptyState, Row, Screen } from '../../components/UI';
import { SERVICE_META, statusIndex } from '../../data/types';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

export default function JobsScreen() {
  const navigation = useNavigation<Nav>();
  const user = useStore((s) => s.user);
  const jobs = useStore((s) => s.availableJobs);
  const online = useStore((s) => s.washerOnline);
  const setOnline = useStore((s) => s.setWasherOnline);
  const orders = useStore((s) => s.orders);
  const activeJobId = useStore((s) => s.activeJobId);
  const activeJob = orders.find((o) => o.id === activeJobId && o.status !== 'delivered');

  const earningsFor = (total: number) => +(total * 0.75).toFixed(2);

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: spacing(5) }}>
        <Row style={{ justifyContent: 'space-between', marginTop: spacing(2) }}>
          <View>
            <Text style={type.body}>Hey {user?.name ?? 'there'},</Text>
            <Text style={type.h1}>{online ? 'You’re online' : 'You’re offline'}</Text>
          </View>
          <Switch
            value={online}
            onValueChange={setOnline}
            trackColor={{ true: colors.lime, false: colors.line }}
            thumbColor={colors.white}
          />
        </Row>

        {/* Active job banner */}
        {activeJob && (
          <Card
            tint={colors.blueSofter}
            style={{ marginTop: spacing(4) }}
            onPress={() => {
              const i = statusIndex(activeJob.status);
              if (i <= 1) navigation.navigate('PickupConfirm', { orderId: activeJob.id });
              else if (i < 6) navigation.navigate('JobProgress', { orderId: activeJob.id });
              else if (i === 6) navigation.navigate('JobReady', { orderId: activeJob.id });
              else navigation.navigate('DeliveryConfirm', { orderId: activeJob.id });
            }}
          >
            <Row style={{ justifyContent: 'space-between' }}>
              <Text style={type.bodyStrong}>Active job • {activeJob.id}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.blue} />
            </Row>
            <Text style={[type.small, { marginTop: 4 }]}>
              {activeJob.address} • continue where you left off
            </Text>
          </Card>
        )}

        <Row style={{ justifyContent: 'space-between', marginTop: spacing(6), marginBottom: spacing(3) }}>
          <Text style={type.h3}>Available jobs</Text>
          <View style={styles.countPill}>
            <Text style={[type.small, { color: colors.primary, fontWeight: '700' }]}>{jobs.length} nearby</Text>
          </View>
        </Row>

        {!online && (
          <EmptyState
            icon="moon-outline"
            title="You're offline"
            message="Go online to see pickup jobs near you."
          >
            <Button title="Go online" variant="lime" onPress={() => setOnline(true)} />
          </EmptyState>
        )}

        {online && jobs.length === 0 && (
          <EmptyState
            icon="sparkles-outline"
            title="All caught up"
            message="No jobs nearby right now. We'll notify you the moment one comes in."
          />
        )}

        {online &&
          jobs.map((job) => {
            const meta = SERVICE_META[job.service];
            return (
              <Card key={job.id} style={{ marginBottom: spacing(3) }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Row gap={8}>
                    <View style={styles.svcBadge}>
                      <Ionicons name={meta.icon as any} size={18} color={colors.blue} />
                    </View>
                    <Text style={type.bodyStrong}>{meta.name}</Text>
                  </Row>
                  <Text style={[type.h3, { color: colors.limeDark }]}>
                    +${earningsFor(job.total).toFixed(2)}
                  </Text>
                </Row>

                <View style={{ marginTop: spacing(3), gap: 6 }}>
                  <Row gap={8}>
                    <Ionicons name="location-outline" size={16} color={colors.inkFaint} />
                    <Text style={type.small}>
                      {job.address} • {job.distanceMi} mi away
                    </Text>
                  </Row>
                  <Row gap={8}>
                    <Ionicons name="scale-outline" size={16} color={colors.inkFaint} />
                    <Text style={type.small}>~{job.estWeightLbs} lbs estimated</Text>
                  </Row>
                  <Row gap={8}>
                    <Ionicons name="time-outline" size={16} color={colors.inkFaint} />
                    <Text style={type.small}>
                      Pickup {job.pickupDate.toLowerCase()} • {job.pickupWindow}
                    </Text>
                  </Row>
                </View>

                <Row gap={10} style={{ marginTop: spacing(4) }}>
                  <Button
                    title="Details"
                    variant="secondary"
                    small
                    style={{ flex: 1 }}
                    onPress={() => navigation.navigate('JobDetail', { orderId: job.id })}
                  />
                  <Button
                    title="Accept job"
                    variant="lime"
                    small
                    icon="checkmark"
                    style={{ flex: 2 }}
                    onPress={() => navigation.navigate('JobDetail', { orderId: job.id })}
                  />
                </Row>
              </Card>
            );
          })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  countPill: {
    backgroundColor: colors.blueSoft,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  svcBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
