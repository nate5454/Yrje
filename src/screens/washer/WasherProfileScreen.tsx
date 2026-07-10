import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';
import { Pressable } from 'react-native';
import { Row, Screen } from '../../components/UI';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RowItem, Section } from '../customer/ProfileScreen';

export default function WasherProfileScreen() {
  const user = useStore((s) => s.user);
  const signOut = useStore((s) => s.signOut);
  const online = useStore((s) => s.washerOnline);
  const setOnline = useStore((s) => s.setWasherOnline);

  const confirmSignOut = () =>
    Alert.alert('Log out', 'Your jobs and earnings are saved.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: signOut },
    ]);

  return (
    <Screen>
      {/* Identity */}
      <View style={{ alignItems: 'center', marginTop: spacing(4) }}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 40 }}>🧑🏽</Text>
          <View style={styles.verified}>
            <Ionicons name="checkmark" size={12} color={colors.white} />
          </View>
        </View>
        <Text style={[type.h2, { marginTop: spacing(3) }]}>{user?.name}</Text>
        <Text style={type.small}>{user?.email}</Text>

        <Row gap={20} style={{ marginTop: spacing(4) }}>
          <Stat icon="star" value="4.9" label="Rating" />
          <View style={styles.statDivider} />
          <Stat icon="checkmark-done" value="861" label="Jobs" />
          <View style={styles.statDivider} />
          <Stat icon="calendar" value="2 yrs" label="On Go" />
        </Row>
      </View>

      {/* Availability */}
      <View style={[styles.availability, shadow.card]}>
        <View style={{ flex: 1 }}>
          <Text style={type.bodyStrong}>Available for jobs</Text>
          <Text style={[type.small, { marginTop: 2 }]}>
            {online ? 'You’re visible to nearby customers' : 'You won’t receive new job offers'}
          </Text>
        </View>
        <Switch
          value={online}
          onValueChange={setOnline}
          trackColor={{ true: colors.lime, false: colors.line }}
          thumbColor={colors.white}
        />
      </View>

      <Section title="Payouts">
        <RowItem icon="business-outline" label="Bank account" value="Chase •• 8821" />
        <RowItem icon="cash-outline" label="Payout schedule" value="Weekly, Fri" />
        <RowItem icon="document-text-outline" label="Tax documents" />
      </Section>

      <Section title="Work preferences">
        <RowItem icon="map-outline" label="Service area" value="5 mi radius" />
        <RowItem icon="cube-outline" label="Max load size" value="40 lbs" />
        <RowItem icon="notifications-outline" label="Job alerts" value="On" />
      </Section>

      <Section title="Support">
        <RowItem icon="chatbubbles-outline" label="Washer support" />
        <RowItem icon="school-outline" label="Washer handbook" />
      </Section>

      <Pressable onPress={confirmSignOut} style={[styles.logout, shadow.subtle]}>
        <Ionicons name="log-out-outline" size={20} color={colors.danger} />
        <Text style={[type.bodyStrong, { color: colors.danger }]}>Log out</Text>
      </Pressable>
    </Screen>
  );
}

function Stat({ icon, value, label }: { icon: string; value: string; label: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <Row gap={4}>
        <Ionicons name={icon as any} size={15} color={colors.yellow} />
        <Text style={type.h3}>{value}</Text>
      </Row>
      <Text style={[type.small, { marginTop: 2 }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verified: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statDivider: { width: 1, height: 30, backgroundColor: colors.line },
  availability: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.limeSoft,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginTop: spacing(6),
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingVertical: spacing(4),
    marginTop: spacing(6),
  },
});
