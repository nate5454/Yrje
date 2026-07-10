import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Image, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import { Bubble, Screen } from '../components/UI';
import { colors, spacing, type } from '../theme/theme';
import { RootScreenProps } from '../navigation/types';

const { width } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }: RootScreenProps<'Welcome'>) {
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.spring(rise, { toValue: 0, useNativeDriver: true, speed: 8, bounciness: 6 }),
    ]).start();
  }, [fade, rise]);

  return (
    <Screen scroll={false} edges={['top', 'bottom']}>
      <Bubble size={140} x={-40} y={40} />
      <Bubble size={70} x={width - 90} y={110} color={colors.pinkSoft} />
      <Bubble size={44} x={width - 140} y={330} color={colors.limeSoft} />
      <Bubble size={90} x={-30} y={420} color={colors.yellowSoft} />

      <Animated.View style={[styles.body, { opacity: fade, transform: [{ translateY: rise }] }]}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
        <Text style={[type.hero, styles.headline]}>
          Fresh laundry,{'\n'}delivered to your door
        </Text>
        <Text style={[type.body, styles.sub]}>
          Schedule a pickup, we wash and fold, and it&apos;s back at your door as soon as the same
          day. Laundry day, cancelled.
        </Text>
      </Animated.View>

      <View style={styles.footer}>
        <Button
          title="Get Started"
          iconRight="arrow-forward"
          onPress={() => navigation.navigate('Onboarding')}
        />
        <Button
          title="I already have an account"
          variant="ghost"
          onPress={() => navigation.navigate('Auth', { mode: 'login' })}
          style={{ marginTop: spacing(2) }}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  logo: { width: width * 0.62, height: width * 0.55, resizeMode: 'contain' },
  headline: { textAlign: 'center', marginTop: spacing(8) },
  sub: { textAlign: 'center', marginTop: spacing(3), paddingHorizontal: spacing(4) },
  footer: { paddingBottom: spacing(4) },
});
