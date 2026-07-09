import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { AVAILABLE_JOBS, PAST_ORDERS, WASHERS } from '../data/mock';
import {
  OnboardingAnswers,
  Order,
  OrderStatus,
  Role,
  ServiceType,
  STATUS_FLOW,
  orderPrice,
  statusIndex,
} from '../data/types';

interface User {
  name: string;
  email: string;
  role: Role;
}

interface PlaceOrderInput {
  service: ServiceType;
  address: string;
  pickupDate: string;
  pickupWindow: string;
  estWeightLbs: number;
  instructions?: string;
}

interface State {
  hydrated: boolean;
  user: User | null;
  hasOnboarded: boolean;
  onboarding: OnboardingAnswers;
  orders: Order[];
  availableJobs: Order[];
  activeJobId: string | null;
  washerOnline: boolean;

  setHydrated: () => void;
  signIn: (name: string, email: string, role: Role) => void;
  signOut: () => void;
  setOnboarding: (patch: Partial<OnboardingAnswers>) => void;
  completeOnboarding: () => void;

  placeOrder: (input: PlaceOrderInput) => Order;
  advanceOrder: (id: string) => void;
  setOrderStatus: (id: string, status: OrderStatus) => void;
  rateOrder: (id: string, rating: number, tip: number) => void;

  acceptJob: (id: string) => void;
  logPickup: (id: string, weightLbs: number, bagCount: number) => void;
  completeDelivery: (id: string) => void;
  setWasherOnline: (v: boolean) => void;
}

let orderSeq = 3200;

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      hydrated: false,
      user: null,
      hasOnboarded: false,
      onboarding: { preferences: [] },
      orders: PAST_ORDERS,
      availableJobs: AVAILABLE_JOBS,
      activeJobId: null,
      washerOnline: true,

      setHydrated: () => set({ hydrated: true }),

      signIn: (name, email, role) => set({ user: { name, email, role } }),

      signOut: () => set({ user: null }),

      setOnboarding: (patch) => set((s) => ({ onboarding: { ...s.onboarding, ...patch } })),

      completeOnboarding: () => set({ hasOnboarded: true }),

      placeOrder: (input) => {
        const price = orderPrice(input.estWeightLbs, input.service);
        const order: Order = {
          id: `GL-${orderSeq++}`,
          service: input.service,
          status: 'washer_assigned',
          createdAt: Date.now(),
          pickupDate: input.pickupDate,
          pickupWindow: input.pickupWindow,
          address: input.address,
          instructions: input.instructions,
          estWeightLbs: input.estWeightLbs,
          subtotal: price.subtotal,
          deliveryFee: price.deliveryFee,
          total: price.total,
          washer: WASHERS[Math.floor(Math.random() * WASHERS.length)],
          etaMinutes: 24,
        };
        set((s) => ({ orders: [order, ...s.orders] }));
        return order;
      },

      advanceOrder: (id) => {
        const o = get().orders.find((x) => x.id === id);
        if (!o) return;
        const i = statusIndex(o.status);
        if (i < 0 || i >= STATUS_FLOW.length - 1) return;
        get().setOrderStatus(id, STATUS_FLOW[i + 1]);
      },

      setOrderStatus: (id, status) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === id
              ? {
                  ...o,
                  status,
                  etaMinutes:
                    status === 'out_for_delivery' ? 14 : status === 'delivered' ? undefined : o.etaMinutes,
                }
              : o,
          ),
        })),

      rateOrder: (id, rating, tip) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === id ? { ...o, rating, tip, total: +(o.subtotal + o.deliveryFee + tip).toFixed(2) } : o,
          ),
        })),

      acceptJob: (id) =>
        set((s) => {
          const job = s.availableJobs.find((j) => j.id === id);
          if (!job) return s;
          const accepted: Order = { ...job, status: 'washer_assigned', washer: WASHERS[0] };
          return {
            availableJobs: s.availableJobs.filter((j) => j.id !== id),
            orders: [accepted, ...s.orders.filter((o) => o.id !== id)],
            activeJobId: id,
          };
        }),

      logPickup: (id, weightLbs, bagCount) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === id
              ? {
                  ...o,
                  status: 'picked_up' as OrderStatus,
                  actualWeightLbs: weightLbs,
                  bagCount,
                  subtotal: +(weightLbs * 2).toFixed(2),
                  total: +(weightLbs * 2 + o.deliveryFee).toFixed(2),
                }
              : o,
          ),
        })),

      completeDelivery: (id) =>
        set((s) => ({
          orders: s.orders.map((o) => (o.id === id ? { ...o, status: 'delivered' as OrderStatus } : o)),
          activeJobId: null,
        })),

      setWasherOnline: (v) => set({ washerOnline: v }),
    }),
    {
      name: 'golaundry-store',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({
        user: s.user,
        hasOnboarded: s.hasOnboarded,
        onboarding: s.onboarding,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    },
  ),
);

export function activeCustomerOrder(orders: Order[]): Order | undefined {
  return orders.find((o) => o.status !== 'delivered' && statusIndex(o.status) >= 0);
}
