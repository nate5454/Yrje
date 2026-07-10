import { Order, Payout, Washer } from './types';

export const WASHERS: Washer[] = [
  { id: 'w1', name: 'Maria S.', photo: '👩🏽‍🦱', rating: 4.9, jobsCompleted: 412, vehicle: 'Honda CR-V • Blue' },
  { id: 'w2', name: 'James T.', photo: '👨🏾', rating: 4.8, jobsCompleted: 287, vehicle: 'Toyota Corolla • Silver' },
  { id: 'w3', name: 'Priya K.', photo: '👩🏻', rating: 5.0, jobsCompleted: 156, vehicle: 'Mazda 3 • Red' },
];

export const PAST_ORDERS: Order[] = [
  {
    id: 'GL-2481',
    service: 'wash_fold',
    status: 'delivered',
    createdAt: Date.now() - 6 * 86400000,
    pickupDate: 'Jul 3',
    pickupWindow: '9–11 AM',
    address: '284 Maple Ave, Apt 4B',
    estWeightLbs: 18,
    actualWeightLbs: 19,
    bagCount: 2,
    subtotal: 38.0,
    deliveryFee: 0,
    tip: 5,
    total: 43.0,
    washer: WASHERS[0],
    rating: 5,
  },
  {
    id: 'GL-2364',
    service: 'express',
    status: 'delivered',
    createdAt: Date.now() - 13 * 86400000,
    pickupDate: 'Jun 26',
    pickupWindow: '1–3 PM',
    address: '284 Maple Ave, Apt 4B',
    estWeightLbs: 12,
    actualWeightLbs: 11,
    bagCount: 1,
    subtotal: 33.0,
    deliveryFee: 5,
    tip: 4,
    total: 42.0,
    washer: WASHERS[1],
    rating: 5,
  },
  {
    id: 'GL-2199',
    service: 'dry_cleaning',
    status: 'delivered',
    createdAt: Date.now() - 21 * 86400000,
    pickupDate: 'Jun 18',
    pickupWindow: '4–6 PM',
    address: '284 Maple Ave, Apt 4B',
    estWeightLbs: 10,
    actualWeightLbs: 10,
    bagCount: 1,
    subtotal: 32.0,
    deliveryFee: 5,
    tip: 0,
    total: 37.0,
    washer: WASHERS[2],
    rating: 4,
  },
];

// Jobs available in the washer marketplace
export const AVAILABLE_JOBS: Order[] = [
  {
    id: 'GL-3105',
    service: 'wash_fold',
    status: 'placed',
    createdAt: Date.now() - 12 * 60000,
    pickupDate: 'Today',
    pickupWindow: '2–4 PM',
    address: '1120 Birchwood Dr',
    instructions: 'Gate code 4482. Bags on the porch.',
    estWeightLbs: 22,
    subtotal: 44.0,
    deliveryFee: 0,
    total: 44.0,
    distanceMi: 1.2,
    customerName: 'Emily R.',
  },
  {
    id: 'GL-3111',
    service: 'express',
    status: 'placed',
    createdAt: Date.now() - 6 * 60000,
    pickupDate: 'Today',
    pickupWindow: '3–5 PM',
    address: '77 Harbor St, Unit 12',
    instructions: 'Fragrance-free detergent please.',
    estWeightLbs: 14,
    subtotal: 37.0,
    deliveryFee: 5,
    total: 42.0,
    distanceMi: 2.8,
    customerName: 'Devon M.',
  },
  {
    id: 'GL-3117',
    service: 'wash_fold',
    status: 'placed',
    createdAt: Date.now() - 2 * 60000,
    pickupDate: 'Tomorrow',
    pickupWindow: '9–11 AM',
    address: '406 Sycamore Ln',
    estWeightLbs: 31,
    subtotal: 62.0,
    deliveryFee: 0,
    total: 62.0,
    distanceMi: 3.5,
    customerName: 'Grace L.',
  },
];

export const PAYOUTS: Payout[] = [
  { id: 'p1', label: 'Weekly payout', amount: 214.5, date: 'Jul 7', status: 'paid' },
  { id: 'p2', label: 'Weekly payout', amount: 189.0, date: 'Jun 30', status: 'paid' },
  { id: 'p3', label: 'Weekly payout', amount: 246.75, date: 'Jun 23', status: 'paid' },
];

export const WEEKLY_EARNINGS = [
  { day: 'Mon', amount: 42 },
  { day: 'Tue', amount: 68 },
  { day: 'Wed', amount: 31 },
  { day: 'Thu', amount: 84 },
  { day: 'Fri', amount: 57 },
  { day: 'Sat', amount: 96 },
  { day: 'Sun', amount: 24 },
];

// A fixed "city" region used for the mock live map
export const MAP_REGION = {
  latitude: 30.2672,
  longitude: -97.7431,
  latitudeDelta: 0.035,
  longitudeDelta: 0.025,
};

export const HOME_COORD = { latitude: 30.2612, longitude: -97.7355 };
export const WASHER_COORD = { latitude: 30.2745, longitude: -97.7524 };
