import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { OrderCard, StatusPill, WasherRow } from '../../components/OrderBits';
import { Card, Row, Screen, SectionHeader } from '../../components/UI';
import { SERVICE_META, ServiceType, STATUS_META } from '../../data/types';
import { activeCustomerOrder, useStore } from '../../store/useStore';
import { colors, radius, shadow, spacing, type } from '../../theme/theme';
import { RootStackParamList } from '../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const SERVICES: ServiceType[] = ['wash_fold', 'dry_cleaning', 'express'];

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const user = useStore((s) => s.user);
  const orders = useStore((s) => s.orders);
  const active = activeCustomerOrder(orders);
  const recent = orders.filter((o) => o.status === 'delivered').slice(0, 2);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <Screen padded={false}>
      <View style={{ paddingHorizontal: spacing(5) }}>
        {/* Header */}
        <Row style={{ justifyContent: 'space-between', marginTop: spacing(2) }}>
          <View>
            <Text style={type.body}>{greeting},</Text>
            <Text style={type.h1}>{user?.name ?? 'there'} 👋</Text>
          </View>
          <Image source={require('../../../assets/logo.png')} style={styles.brandMark} />
        </Row>

        {/* Hero CTA */}
        <Pressable onPress={() => navigation.navigate('PlaceOrder')}>
          <LinearGradient
            colors={[colors.blue, colors.primary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.hero, shadow.raised]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[type.h2, { color: colors.white }]}>Schedule a pickup</Text>
              <Text style={[type.small, { color: '#CFE6F5', marginTop: 4 }]}>
                From $2.00/lb • Free delivery over $35
              </Text>
              <View style={styles.heroBtn}>
                <Text style={[type.smallStrong, { color: colors.primary }]}>Start an order</Text>
                <Ionicons name="arrow-forward" size={15} color={colors.primary} />
              </View>
            </View>
            <View style={styles.heroIcon}>
              <Ionicons name="basket" size={44} color={colors.white} />
            </View>
          </LinearGradient>
        </Pressable>

        {/* Active order */}
        {active && (
          <>
            <SectionHeader title="Active order" />
            <Card onPress={() => navigation.navigate('Tracking', { orderId: active.id })} tint={colors.blueSofter}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Text style={type.bodyStrong}>
                  {SERVICE_META[active.service].name} • {active.id}
                </Text>
                <StatusPill status={active.status} />
              </Row>
              <Text style={[type.small, { marginTop: 4 }]}>
                {STATUS_META[active.status].customerLabel}
                {active.etaMinutes ? ` • ETA ${active.etaMinutes} min` : ''}
              </Text>
              <View style={{ marginTop: spacing(3) }}>
                <WasherRow order={active} />
              </View>
              <Row style={{ marginTop: spacing(2), justifyContent: 'space-between' }}>
                <Text style={[type.smallStrong, { color: colors.blue }]}>Track your order</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.blue} />
              </Row>
            </Card>
          </>
        )}

        {/* Services */}
        <SectionHeader title="Our services" />
        <Row gap={10}>
          {SERVICES.map((s) => {
            const meta = SERVICE_META[s];
            return (
              <Pressable
                key={s}
                style={[styles.serviceCard, shadow.card]}
                onPress={() => navigation.navigate('PlaceOrder', { service: s })}
              >
                <View style={styles.serviceIcon}>
                  <Ionicons name={meta.icon as any} size={24} color={colors.blue} />
                </View>
                <Text style={[type.smallStrong, { color: colors.ink, marginTop: 10 }]}>{meta.name}</Text>
                <Text style={[type.small, { fontSize: 11, marginTop: 2 }]}>
                  {s === 'wash_fold' ? '$2.00/lb' : `+$${meta.addOn} add-on`}
                </Text>
              </Pressable>
            );
          })}
        </Row>

        {/* Trust strip */}
        <View style={[styles.trust, { marginTop: spacing(6) }]}>
          {[
            { icon: 'shield-checkmark', label: 'Vetted washers' },
            { icon: 'camera', label: 'Photo updates' },
            { icon: 'star', label: '4.9 avg rating' },
          ].map((t) => (
            <Row key={t.label} gap={6}>
              <Ionicons name={t.icon as any} size={15} color={colors.limeDark} />
              <Text style={[type.small, { color: colors.inkSoft, fontWeight: '600' }]}>{t.label}</Text>
            </Row>
          ))}
        </View>

        {/* Recent orders */}
        {recent.length > 0 && (
          <>
            <SectionHeader title="Recent orders" action="See all" onAction={() => navigation.navigate('CustomerTabs')} />
            {recent.map((o) => (
              <OrderCard key={o.id} order={o} onPress={() => navigation.navigate('OrderDetail', { orderId: o.id })} />
            ))}
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandMark: { width: 54, height: 48, resizeMode: 'contain' },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.xl,
    padding: spacing(5),
    marginTop: spacing(5),
  },
  heroBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginTop: spacing(4),
  },
  heroIcon: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingVertical: spacing(4),
    paddingHorizontal: spacing(2),
    alignItems: 'center',
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.blueSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trust: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.limeSoft,
    borderRadius: radius.md,
    paddingHorizontal: spacing(4),
    paddingVertical: spacing(3),
  },
});
