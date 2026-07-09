import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LogoPulse } from './src/components/UI';
import RootNavigator from './src/navigation/RootNavigator';
import { useStore } from './src/store/useStore';
import { colors, type } from './src/theme/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});

const MIN_SPLASH_MS = 1800;

export default function App() {
  const hydrated = useStore((s) => s.hydrated);
  const [minTimePassed, setMinTimePassed] = useState(false);
  const [splashDone, setSplashDone] = useState(false);
  const fade = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const t = setTimeout(() => setMinTimePassed(true), MIN_SPLASH_MS);
    return () => clearTimeout(t);
  }, []);

  // Safety net: never hang on the splash if storage rehydration is slow.
  useEffect(() => {
    const t = setTimeout(() => useStore.getState().setHydrated(), 2500);
    return () => clearTimeout(t);
  }, []);

  const ready = hydrated && minTimePassed;

  useEffect(() => {
    if (ready && !splashDone) {
      Animated.timing(fade, { toValue: 0, duration: 450, useNativeDriver: true }).start(() =>
        setSplashDone(true),
      );
    }
  }, [ready, splashDone, fade]);

  const onSplashLayout = useCallback(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <RootNavigator />
        {!splashDone && (
          <Animated.View style={[styles.splash, { opacity: fade }]} onLayout={onSplashLayout}>
            <LogoPulse size={220} />
            <Text style={[type.body, styles.tagline]}>Fresh laundry, delivered.</Text>
            <View style={styles.dots}>
              <LoadingDots />
            </View>
          </Animated.View>
        )}
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function LoadingDots() {
  const anims = useRef([0, 1, 2].map(() => new Animated.Value(0.3))).current;

  useEffect(() => {
    const loops = anims.map((a, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 180),
          Animated.timing(a, { toValue: 1, duration: 350, useNativeDriver: true }),
          Animated.timing(a, { toValue: 0.3, duration: 350, useNativeDriver: true }),
          Animated.delay((2 - i) * 180),
        ]),
      ),
    );
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [anims]);

  const dotColors = [colors.blue, colors.pink, colors.lime];
  return (
    <View style={{ flexDirection: 'row', gap: 10 }}>
      {anims.map((a, i) => (
        <Animated.View
          key={i}
          style={{
            width: 10,
            height: 10,
            borderRadius: 5,
            backgroundColor: dotColors[i],
            opacity: a,
          }}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  splash: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tagline: { marginTop: 18, color: colors.primary, fontWeight: '600' },
  dots: { position: 'absolute', bottom: 90 },
});
