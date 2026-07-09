import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Row, Screen } from '../../components/UI';
import { useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';

export default function ProfileScreen() {
  const user = useStore((s) => s.user);
  const signOut = useStore((s) => s.signOut);
  const address = useStore((s) => s.onboarding.address);
  const [notifs, setNotifs] = useState(true);

  const confirmSignOut = () =>
    Alert.alert('Log out', 'You can always come back — your orders are saved.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: signOut },
    ]);

  return (
    <Screen>
      {/* Identity */}
      <Row gap={14} style={{ marginTop: spacing(3) }}>
        <View style={styles.avatar}>
          <Text style={{ fontSize: 30 }}>😀</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={type.h2}>{user?.name}</Text>
          <Text style={type.small}>{user?.email}</Text>
        </View>
      </Row>

      {/* Loyalty strip */}
      <View style={[styles.loyalty, shadow.card]}>
        <View style={{ flex: 1 }}>
          <Text style={[type.smallStrong, { color: colors.primary }]}>Go Laundry Rewards</Text>
          <Text style={[type.small, { marginTop: 2 }]}>2 more orders until a free delivery month</Text>
        </View>
        <Text style={{ fontSize: 30 }}>🏆</Text>
      </View>

      <Section title="Account">
        <RowItem icon="location-outline" label="Addresses" value={address ?? 'Add an address'} />
        <RowItem icon="card-outline" label="Payment methods" value="Visa •• 4242" />
        <RowItem icon="pricetags-outline" label="Promos & credits" value="$5 credit" />
      </Section>

      <Section title="Preferences">
        <Row style={styles.rowItem}>
          <View style={styles.rowIcon}>
            <Ionicons name="notifications-outline" size={20} color={colors.blue} />
          </View>
          <Text style={[type.bodyStrong, { flex: 1, marginLeft: spacing(3) }]}>Order notifications</Text>
          <Switch
            value={notifs}
            onValueChange={setNotifs}
            trackColor={{ true: colors.blue, false: colors.line }}
            thumbColor={colors.white}
          />
        </Row>
        <RowItem icon="water-outline" label="Laundry preferences" value="Fragrance-free" />
      </Section>

      <Section title="Support">
        <RowItem icon="chatbubbles-outline" label="Chat with support" />
        <RowItem icon="help-circle-outline" label="FAQ & help center" />
        <RowItem icon="document-text-outline" label="Terms & privacy" />
      </Section>

      <Pressable onPress={confirmSignOut} style={[styles.logout, shadow.subtle]}>
        <Ionicons name="log-out-outline" size={20} color={colors.danger} />
        <Text style={[type.bodyStrong, { color: colors.danger }]}>Log out</Text>
      </Pressable>

      <Text style={[type.small, { textAlign: 'center', marginTop: spacing(5) }]}>
        Go Laundry v1.0.0 • Fresh laundry, delivered.
      </Text>
    </Screen>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ marginTop: spacing(6) }}>
      <Text style={[type.label, { marginBottom: spacing(2) }]}>{title}</Text>
      <View style={[styles.section, shadow.subtle]}>{children}</View>
    </View>
  );
}

export function RowItem({
  icon,
  label,
  value,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.rowItem, pressed && { opacity: 0.7 }]}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={20} color={colors.blue} />
      </View>
      <Text style={[type.bodyStrong, { flex: 1, marginLeft: spacing(3) }]}>{label}</Text>
      {value && (
        <Text style={[type.small, { marginRight: 6, maxWidth: 140 }]} numberOfLines={1}>
          {value}
        </Text>
      )}
      <Ionicons name="chevron-forward" size={18} color={colors.inkFaint} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.pinkSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loyalty: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.yellowSoft,
    borderRadius: radius.lg,
    padding: spacing(4),
    marginTop: spacing(5),
  },
  section: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingHorizontal: spacing(4),
  },
  rowItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing(3.5),
    borderBottomWidth: 1,
    borderBottomColor: colors.bgSubtle,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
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
