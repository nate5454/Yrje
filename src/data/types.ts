export type Role = 'customer' | 'washer';

export type ServiceType = 'wash_fold' | 'dry_cleaning' | 'express';

export type OrderStatus =
  | 'placed'
  | 'washer_assigned'
  | 'picked_up'
  | 'washing'
  | 'drying'
  | 'folding'
  | 'ready'
  | 'out_for_delivery'
  | 'delivered';

export interface Washer {
  id: string;
  name: string;
  photo: string; // emoji avatar
  rating: number;
  jobsCompleted: number;
  vehicle: string;
}

export interface Order {
  id: string;
  service: ServiceType;
  status: OrderStatus;
  createdAt: number;
  pickupDate: string;
  pickupWindow: string;
  address: string;
  instructions?: string;
  estWeightLbs: number;
  actualWeightLbs?: number;
  bagCount?: number;
  subtotal: number;
  deliveryFee: number;
  tip?: number;
  total: number;
  washer?: Washer;
  rating?: number;
  etaMinutes?: number;
  distanceMi?: number;
  customerName?: string;
}

export interface OnboardingAnswers {
  frequency?: string;
  priority?: string;
  preferences: string[];
  address?: string;
}

export interface Payout {
  id: string;
  label: string;
  amount: number;
  date: string;
  status: 'paid' | 'pending';
}

export const SERVICE_META: Record<
  ServiceType,
  { name: string; desc: string; icon: string; perLb: number; addOn: number; turnaround: string }
> = {
  wash_fold: {
    name: 'Wash & Fold',
    desc: 'Washed, dried & neatly folded',
    icon: 'shirt-outline',
    perLb: 2.0,
    addOn: 0,
    turnaround: '24 hr turnaround',
  },
  dry_cleaning: {
    name: 'Dry Cleaning',
    desc: 'Delicates & professional garments',
    icon: 'business-outline',
    perLb: 2.0,
    addOn: 12,
    turnaround: '48 hr turnaround',
  },
  express: {
    name: 'Express',
    desc: 'Same-day wash & return',
    icon: 'flash-outline',
    perLb: 2.0,
    addOn: 9,
    turnaround: 'Same-day turnaround',
  },
};

export const PRICING = {
  perLb: 2.0,
  deliveryFee: 5,
  freeDeliveryOver: 35,
  minLbs: 10,
  platformCut: 0.25,
};

export const STATUS_FLOW: OrderStatus[] = [
  'placed',
  'washer_assigned',
  'picked_up',
  'washing',
  'drying',
  'folding',
  'ready',
  'out_for_delivery',
  'delivered',
];

export const STATUS_META: Record<OrderStatus, { label: string; customerLabel: string; icon: string }> = {
  placed: { label: 'Order placed', customerLabel: 'Finding your washer', icon: 'receipt-outline' },
  washer_assigned: { label: 'Washer assigned', customerLabel: 'Washer assigned', icon: 'person-circle-outline' },
  picked_up: { label: 'Picked up', customerLabel: 'Laundry picked up', icon: 'cube-outline' },
  washing: { label: 'Washing', customerLabel: 'Washing', icon: 'water-outline' },
  drying: { label: 'Drying', customerLabel: 'Drying', icon: 'sunny-outline' },
  folding: { label: 'Folding', customerLabel: 'Folding', icon: 'albums-outline' },
  ready: { label: 'Ready for delivery', customerLabel: 'Fresh & ready', icon: 'checkmark-circle-outline' },
  out_for_delivery: { label: 'Out for delivery', customerLabel: 'On the way to you', icon: 'car-outline' },
  delivered: { label: 'Delivered', customerLabel: 'Delivered', icon: 'home-outline' },
};

export function statusIndex(s: OrderStatus): number {
  return STATUS_FLOW.indexOf(s);
}

export function orderPrice(estWeightLbs: number, service: ServiceType) {
  const lbs = Math.max(estWeightLbs, PRICING.minLbs);
  const subtotal = +(lbs * PRICING.perLb + SERVICE_META[service].addOn).toFixed(2);
  const deliveryFee = subtotal >= PRICING.freeDeliveryOver ? 0 : PRICING.deliveryFee;
  return { subtotal, deliveryFee, total: +(subtotal + deliveryFee).toFixed(2) };
}
