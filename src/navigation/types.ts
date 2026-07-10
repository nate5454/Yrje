import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ServiceType } from '../data/types';

export type RootStackParamList = {
  Welcome: undefined;
  Onboarding: undefined;
  Auth: { mode?: 'login' | 'signup' } | undefined;

  CustomerTabs: undefined;
  PlaceOrder: { service?: ServiceType } | undefined;
  OrderConfirmed: { orderId: string };
  Tracking: { orderId: string };
  OrderComplete: { orderId: string };
  OrderDetail: { orderId: string };

  WasherTabs: undefined;
  JobDetail: { orderId: string };
  PickupConfirm: { orderId: string };
  JobProgress: { orderId: string };
  JobReady: { orderId: string };
  DeliveryConfirm: { orderId: string };
};

export type RootScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<
  RootStackParamList,
  T
>;

export type CustomerTabParamList = {
  Home: undefined;
  Activity: undefined;
  Profile: undefined;
};

export type WasherTabParamList = {
  Jobs: undefined;
  Earnings: undefined;
  History: undefined;
  WasherProfile: undefined;
};
