import { Ionicons } from '@expo/vector-icons';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { useStore } from '../store/useStore';
import { colors } from '../theme/theme';
import { CustomerTabParamList, RootStackParamList, WasherTabParamList } from './types';

import AuthScreen from '../screens/AuthScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import WelcomeScreen from '../screens/WelcomeScreen';

import ActivityScreen from '../screens/customer/ActivityScreen';
import HomeScreen from '../screens/customer/HomeScreen';
import OrderCompleteScreen from '../screens/customer/OrderCompleteScreen';
import OrderConfirmedScreen from '../screens/customer/OrderConfirmedScreen';
import OrderDetailScreen from '../screens/customer/OrderDetailScreen';
import PlaceOrderScreen from '../screens/customer/PlaceOrderScreen';
import ProfileScreen from '../screens/customer/ProfileScreen';
import TrackingScreen from '../screens/customer/TrackingScreen';

import DeliveryConfirmScreen from '../screens/washer/DeliveryConfirmScreen';
import EarningsScreen from '../screens/washer/EarningsScreen';
import JobDetailScreen from '../screens/washer/JobDetailScreen';
import JobProgressScreen from '../screens/washer/JobProgressScreen';
import JobReadyScreen from '../screens/washer/JobReadyScreen';
import JobsScreen from '../screens/washer/JobsScreen';
import PickupConfirmScreen from '../screens/washer/PickupConfirmScreen';
import WasherHistoryScreen from '../screens/washer/WasherHistoryScreen';
import WasherProfileScreen from '../screens/washer/WasherProfileScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const CustomerTab = createBottomTabNavigator<CustomerTabParamList>();
const WasherTab = createBottomTabNavigator<WasherTabParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.bg,
    primary: colors.blue,
    card: colors.white,
    text: colors.ink,
    border: colors.line,
  },
};

const tabOptions = {
  headerShown: false,
  tabBarActiveTintColor: colors.blue,
  tabBarInactiveTintColor: colors.inkFaint,
  tabBarLabelStyle: { fontSize: 11, fontWeight: '600' as const },
  tabBarStyle: {
    borderTopWidth: 0,
    elevation: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
  },
};

function icon(name: keyof typeof Ionicons.glyphMap, focusedName: keyof typeof Ionicons.glyphMap) {
  return ({ color, focused, size }: { color: string; focused: boolean; size: number }) => (
    <Ionicons name={focused ? focusedName : name} size={size} color={color} />
  );
}

function CustomerTabs() {
  return (
    <CustomerTab.Navigator screenOptions={tabOptions}>
      <CustomerTab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarIcon: icon('home-outline', 'home') }}
      />
      <CustomerTab.Screen
        name="Activity"
        component={ActivityScreen}
        options={{ title: 'Orders', tabBarIcon: icon('receipt-outline', 'receipt') }}
      />
      <CustomerTab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: icon('person-outline', 'person') }}
      />
    </CustomerTab.Navigator>
  );
}

function WasherTabs() {
  return (
    <WasherTab.Navigator screenOptions={tabOptions}>
      <WasherTab.Screen
        name="Jobs"
        component={JobsScreen}
        options={{ tabBarIcon: icon('briefcase-outline', 'briefcase') }}
      />
      <WasherTab.Screen
        name="Earnings"
        component={EarningsScreen}
        options={{ tabBarIcon: icon('wallet-outline', 'wallet') }}
      />
      <WasherTab.Screen
        name="History"
        component={WasherHistoryScreen}
        options={{ tabBarIcon: icon('time-outline', 'time') }}
      />
      <WasherTab.Screen
        name="WasherProfile"
        component={WasherProfileScreen}
        options={{ title: 'Profile', tabBarIcon: icon('person-outline', 'person') }}
      />
    </WasherTab.Navigator>
  );
}

export default function RootNavigator() {
  const user = useStore((s) => s.user);

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShadowVisible: false,
          headerTintColor: colors.ink,
          headerTitleStyle: { fontWeight: '700' },
          headerBackButtonDisplayMode: 'minimal',
        }}
      >
        {!user ? (
          <>
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
          </>
        ) : user.role === 'customer' ? (
          <>
            <Stack.Screen name="CustomerTabs" component={CustomerTabs} options={{ headerShown: false }} />
            <Stack.Screen name="PlaceOrder" component={PlaceOrderScreen} options={{ title: 'Schedule pickup' }} />
            <Stack.Screen
              name="OrderConfirmed"
              component={OrderConfirmedScreen}
              options={{ headerShown: false, gestureEnabled: false }}
            />
            <Stack.Screen name="Tracking" component={TrackingScreen} options={{ title: 'Track order' }} />
            <Stack.Screen
              name="OrderComplete"
              component={OrderCompleteScreen}
              options={{ headerShown: false, gestureEnabled: false }}
            />
            <Stack.Screen name="OrderDetail" component={OrderDetailScreen} options={{ title: 'Order details' }} />
          </>
        ) : (
          <>
            <Stack.Screen name="WasherTabs" component={WasherTabs} options={{ headerShown: false }} />
            <Stack.Screen name="JobDetail" component={JobDetailScreen} options={{ title: 'Job details' }} />
            <Stack.Screen name="PickupConfirm" component={PickupConfirmScreen} options={{ title: 'Pickup' }} />
            <Stack.Screen name="JobProgress" component={JobProgressScreen} options={{ title: 'In progress' }} />
            <Stack.Screen name="JobReady" component={JobReadyScreen} options={{ title: 'Ready for delivery' }} />
            <Stack.Screen
              name="DeliveryConfirm"
              component={DeliveryConfirmScreen}
              options={{ title: 'Delivery' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
