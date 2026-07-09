# Go Laundry 🧺

**Fresh laundry, delivered.** An on-demand laundry pickup, wash & fold, and delivery app — Uber-style UX for laundry. Built with Expo (React Native + TypeScript), designed for the iOS App Store.

<p align="center">
  <img src="assets/logo.png" width="220" alt="Go Laundry logo" />
</p>

## What's inside

One app, two experiences, selected at login:

### Customer experience
- Animated splash & loading screens with the Go Laundry logo
- Welcome screen + invested 4-step onboarding (frequency, priorities, preferences, address) with progress bar
- Sign up / login with email, plus Apple & Google sign-in buttons
- Home with big **Schedule Pickup** CTA, active-order card, services, and recent orders
- Place order in under 60 seconds: service (Wash & Fold / Dry Cleaning / Express), load size, address, pickup date & time window, special instructions, live price estimate ($2.00/lb, $5 delivery fee waived over $35, 10 lb minimum)
- Order confirmation with checkmark pop animation
- Live tracking: map with washer location & ETA, washer profile card, step-by-step status (Washer Assigned → Pickup → Washing → Delivery)
- Order complete: delivery photo, 5-star rating, tipping, Order Again
- Order history + itemized receipts
- Profile: addresses, payment methods, notifications, support, logout

### Washer experience
- Online/offline availability toggle
- Available jobs feed with earnings (75% share), distance, weight & pickup window
- Job detail with map preview, customer info, special instructions, payout breakdown
- Pickup confirmation: bag photo, weight & bag count logging (sets final price)
- In-progress status selector: Washing → Drying → Folding → Ready (customer sees updates live)
- Finished-laundry photo + Start Delivery
- Delivery confirmation with photo at door and earnings celebration
- Earnings dashboard: balance, pending payout, weekly chart, payout history
- Job history with earnings & ratings
- Washer profile: rating, jobs completed, bank details, service area, availability

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your iPhone, or press `i` to open the iOS simulator (macOS + Xcode required).

## Ship it to the App Store

The app is configured (`app.json`) with the display name **Go Laundry**, bundle id `com.golaundry.app`, the logo as app icon, and a branded splash screen. To publish:

1. Create an [expo.dev](https://expo.dev) account and an [Apple Developer](https://developer.apple.com) account ($99/yr).
2. `npm install -g eas-cli && eas login`
3. `eas build:configure` (creates `eas.json` and links the project)
4. `eas build --platform ios` — cloud-builds a signed `.ipa` (EAS walks you through Apple credentials)
5. `eas submit --platform ios` — uploads straight to App Store Connect / TestFlight

## Swapping in real services

The app runs fully self-contained with simulated data so every flow is demoable end-to-end. Production integration points, each isolated for easy swapping:

| Feature | Where | Swap in |
| --- | --- | --- |
| Auth (email/Apple/Google) | `src/screens/AuthScreen.tsx` | Firebase Auth, Supabase, or Clerk |
| Orders & live status | `src/store/useStore.ts` | Your API + WebSockets/Firestore |
| Payments & washer payouts | order placement / earnings screens | Stripe + Stripe Connect (75/25 split) |
| Maps & live washer location | `src/screens/customer/TrackingScreen.tsx` | Google Maps SDK key + driver location feed |
| Photo capture (pickup/delivery) | `PhotoTile` in `src/components/UI.tsx` | `expo-camera` / `expo-image-picker` |
| Push notifications | — | `expo-notifications` |

## Brand

| Token | Value |
| --- | --- |
| Primary blue | `#1A5276` |
| Bright blue | `#2E86C1` |
| Accent pink | `#E91E91` |
| Lime green | `#A8D600` |
| Yellow | `#FFD700` |

Theme tokens live in `src/theme/theme.ts`. Light mode only, bright white backgrounds, rounded corners, soft shadows — per the brand spec.
