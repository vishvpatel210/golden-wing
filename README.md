# GoldenWing – Luxury Flight Booking Application

<div align="center">
  <h3>✨ The Ultimate Premium Flight Booking Experience ✨</h3>
  <p>Engineered with React Native (Expo SDK 58), TypeScript, Reanimated, Zustand, Node.js, Express, and MongoDB.</p>
</div>

---

## 🏛️ Brand & Aesthetic Identity

**GoldenWing** is crafted to reflect private aviation and presidential royal wings.
- **Deep Obsidian Black:** `#080808` (Primary Background)
- **Smoked Onyx Surface:** `#151515` (Card & Modal Surfaces)
- **Royal Champagne Gold:** `#D4AF37` (Primary Accent & Highlights)
- **Lustrous Gold Glow:** `#F5D76E` (Secondary Accent & Badges)
- **High-Contrast Pure White:** `#FFFFFF` (Primary Typography)
- **Muted Platinum Grey:** `#A0A0A0` (Secondary Details)

---

## 📱 Application Flow & Features

### 1. Authentication & Onboarding
- **Emblem Splash (`/(auth)/splash`):** Animated luxury crest with pulse animation and auto-route guard.
- **Onboarding Carousel (`/(auth)/onboarding`):** 3 full-screen prestige cards detailing private suites, chauffeur tarmac transfers, and global concierge.
- **Privileged Sign In (`/(auth)/login`):** React Hook Form with Zod validation, password visibility toggle, one-click demo pass, and backend JWT auth.
- **Membership Registration (`/(auth)/register`):** VIP profile creation, password confirmation validation, terms acceptance checkbox.

### 2. Home Dashboard (`/(tabs)/index`)
- **Royal Greeting:** Time-sensitive greeting with member tier badge (`ROYAL FIRST`) and avatar.
- **Flight Search Card:**
  - One-Way vs. Round-Trip mode toggles.
  - Interactive Airport Picker modal with instant live filter for global hubs (DXB, LHR, JFK, HND, SIN, CDG, ZRH).
  - Airport Swap animation.
  - 30-Day interactive Date Picker modal.
  - Passenger Counter modal (Adults, Children, Infants) with real-time tally.
  - Cabin Class Selector (Economy, Premium Economy, Business, Royal First Suite).
- **Recent Searches:** One-tap historical search recall.
- **Promotional Vouchers:** Luxury discounts (`GOLDEN15`, `ROYAL20`, `LUXE50`) with 1-tap apply.
- **Popular Destinations:** Curated global destinations with price indicators and quick route selection.

### 3. Flight Search & Results (`/flight-search`)
- **Real-Time Search Results:** Dynamic flights matching departure date, origin, and destination.
- **Quick Filter Pills:** Fastest, Cheapest, Non-Stop, Morning, and Flagship.
- **Comprehensive Filter Modal (`FlightFilterModal`):**
  - Sort by: Best Value, Lowest Fare, Shortest Duration, Earliest Takeoff.
  - Non-stop flights only toggle.
  - Airline filter.
  - Departure time window (Morning, Afternoon, Evening, Night).
  - Dynamic price range slider.
- **Luxury Flight Cards:** Airline emblem, flight number, departure/arrival times, duration, stops, price, and remaining cabin seats.

### 4. Flight Details (`/flight-details`)
- **Route Visualization:** Departure & arrival airports with terminals and boarding gates.
- **Aircraft Overview:** Aircraft model (Airbus A380-800 Royal Suite Edition, Boeing 777-9X), registration, cabin layout.
- **Cabin Amenities Grid:** High-speed Wi-Fi, Lie-flat beds, Dom Pérignon service, 4K screen, Chauffeur drive.
- **Baggage Allowance Breakdown:** Cabin baggage and checked allowance.
- **Policies:** Cancellation flexibility and instant refund guarantees.
- **Fare Breakdown:** Base fare, taxes, and total pricing.

### 5. Passenger Information (`/passenger-info`)
- **Multi-Guest Support:** Dynamic forms for all passengers (Adults, Children).
- **Focus Management:** Controlled React Hook Form / TextInput implementation ensuring stable keyboard interaction without erratic jumping on Android.
- **Auto-Fill:** Logged-in member details pre-populated with one tap.
- **Save to Profile:** Toggle to save passenger passports for fast future checkout.

### 6. Interactive Cabin Seat Selection (`/seat-selection`)
- **Realistic Aircraft Cabin Map:**
  - First Class Private Suites (`1A`, `1K`, `2A`, `2K`) with private sliding doors.
  - Business Class Flatbeds (`3A`, `3B`, `3E`, `3F`).
  - Premium Economy Extra Legroom (`6A`–`6F`) featuring emergency exit indicators.
  - Main Cabin standard seating.
- **Real-time Status States:** Available (gold border), Occupied (muted grey lock), and Selected (radiant gold gradient).
- **Price Calculation:** Dynamic extra fee updates based on cabin tier.

### 7. Luxury Add-ons (`/add-ons`)
- **Extra Baggage:** Additional 23kg check-in luggage.
- **Michelin In-Flight Dining:** Caviar & Wagyu tasting menu.
- **Global Medical & Travel Insurance:** Comprehensive coverage.
- **Tarmac Chauffeur Transfer:** Private Mercedes-Maybach transfer from jet bridge to VIP terminal.
- **Priority Boarding & Lounge Access:** Fast-track security and Royal First lounge access.

### 8. Secure Payment (`/payment`)
- **Payment Methods:**
  - UPI Instant Payment (Google Pay, PhonePe, Paytm, BHIM, custom VPA).
  - Credit / Debit Card with live card validation and bank security chips.
  - Netbanking & Wire Transfer.
- **Coupon Code Engine:** Real-time discount calculation with backend validation (`GOLDEN15`, `ROYAL20`).
- **Fare Summary Breakdown:** Base fare, taxes & airport charges, seat selection fees, add-on services, discount deductions, and final total.
- **Sandbox Simulation:** Realistic processing animation, zero raw card storage, encrypted token flow.

### 9. Booking Confirmation & E-Ticket (`/booking-confirmation`)
- **Boarding Pass Card:** Luxury gold-bordered E-Ticket with PNR, flight number, passenger names, seat numbers, gate, and boarding group.
- **Simulated Barcode & QR Code:** Digital boarding pass ready for airport gate scanners.
- **Action Buttons:** Download PDF Ticket and View in My Trips.

### 10. My Trips & Bookings (`/(tabs)/trips`)
- **Status Tabs:** Upcoming, Completed, and Cancelled trips.
- **Booking Management:**
  - View full trip itinerary.
  - Instant cancellation with 100% refund guarantee under GoldenWing Club.
  - Reschedule flight option.

### 11. Profile & Membership (`/(tabs)/profile`)
- **VIP Tier Showcase:** Alexander Wright – Royal First member with 125,400 Tier Points.
- **Interactive Modals:**
  - Edit Profile modal.
  - Flight Preferences modal (Seat preference, Meal choice, Home airport).
  - 24/7 Royal Concierge modal (Direct hotline, dedicated WhatsApp, concierge email).
  - Legal, Privacy & Terms modal.
  - Secure Logout action.

---

## 🛠️ Tech Stack & Directory Structure

### Frontend (`/frontend`)
- **Framework:** React Native (0.88.1) with Expo SDK 58
- **Language:** TypeScript
- **Routing:** Expo Router (`src/app`)
- **State Management:** Zustand with SecureStore persistence
- **Animations:** React Native Reanimated (4.7.1)
- **Forms & Validation:** React Hook Form + Zod
- **API Client:** Axios with JWT request/response interceptors

```
frontend/
├── src/
│   ├── app/                    # Expo Router file-based screens
│   │   ├── (auth)/             # Splash, Onboarding, Login, Register
│   │   ├── (tabs)/             # Home, Explore, Trips, Saved, Profile
│   │   ├── flight-search.tsx   # Search results & filtering
│   │   ├── flight-details.tsx  # Flight itinerary & fare breakdown
│   │   ├── passenger-info.tsx  # Multi-guest form with stable focus
│   │   ├── seat-selection.tsx  # Interactive airplane seat map
│   │   ├── add-ons.tsx         # Baggage, dining, insurance, chauffeur
│   │   ├── payment.tsx         # UPI, Card, Netbanking & Coupons
│   │   └── booking-confirmation.tsx # E-Ticket boarding pass
│   ├── components/
│   │   ├── common/             # GoldenButton, GoldenInput, GoldenCard, etc.
│   │   ├── flight/             # FlightFilterModal
│   │   └── home/               # Modals & carousels
│   ├── constants/              # Theme, airports, mock flights
│   ├── services/               # api, authService, flightService, bookingService
│   ├── store/                  # authStore, bookingStore
│   ├── types/                  # user, flight, booking, index
│   └── utils/                  # storage, formatters, validation
├── app.json
├── package.json
└── tsconfig.json
```

### Backend (`/backend`)
- **Runtime:** Node.js (v24.x) & Express.js
- **Database:** MongoDB & Mongoose
- **Security:** JWT (JSON Web Tokens), bcryptjs password hashing, CORS
- **Logging:** Morgan

```
backend/
├── config/
│   └── db.js                   # Mongoose connection handler
├── controllers/
│   ├── authController.js       # Register, login, me, forgot/reset password
│   ├── userController.js       # Profile management
│   ├── flightController.js     # Flights & airports
│   ├── seatController.js       # Seat maps & atomic reservations
│   ├── bookingController.js    # Booking creation, retrieval, cancellation
│   ├── paymentController.js    # Payment initiation & verification
│   └── couponController.js     # Promo validation & discount engine
├── middleware/
│   ├── authMiddleware.js       # JWT bearer token verification
│   └── errorMiddleware.js      # Global error and 404 handlers
├── models/
│   ├── User.js
│   ├── Flight.js
│   ├── Airport.js
│   ├── Seat.js                 # Unique compound index (flightId, number)
│   ├── Booking.js
│   ├── Payment.js
│   └── Coupon.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── flightRoutes.js
│   ├── airportRoutes.js
│   ├── passengerRoutes.js
│   ├── seatRoutes.js
│   ├── bookingRoutes.js
│   ├── paymentRoutes.js
│   └── couponRoutes.js
├── utils/
│   ├── generateToken.js        # JWT token helper
│   └── seedData.js             # Seeder with airports, flights, seats, VIP user
├── package.json
└── server.js
```

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18+ recommended)
- npm or pnpm or yarn
- MongoDB (local or MongoDB Atlas connection string)
- Expo Go app on mobile (or iOS Simulator / Android Emulator)

---

### 2. Run the Backend API

```bash
# Navigate to the backend directory
cd d:\react-app\golden-wing\backend

# Install dependencies (already installed)
npm install

# Seed the database with international flights, airports, seats, and VIP account
npm run seed

# Start the Express API server (runs on port 5000)
npm start
# or for hot-reloading:
npm run dev
```

Health check: `http://localhost:5000/health`
API root: `http://localhost:5000/`

---

### 3. Run the Frontend Mobile App

```bash
# Navigate to the frontend directory
cd d:\react-app\golden-wing\frontend

# Start Expo development server
npx expo start
```

Press:
- `a` to open in **Android Emulator**
- `i` to open in **iOS Simulator**
- `w` to open in **Web Browser**
- Or scan the terminal QR code with your phone via **Expo Go**

---

## 🔑 Demo VIP Credentials

For instant demonstration and testing:
- **Email:** `alexander.wright@goldenwing.luxury`
- **Password:** `Password123#`
- Alternatively, tap **"Quick Royal Pass (One-Click Demo)"** on the sign-in screen to instantly authenticate as Alexander Wright with Royal First status.

---

## 🧪 Verification & Quality Checks Completed
- **TypeScript Compilation:** `npx tsc --noEmit` -> **0 Errors**
- **Web Production Bundle:** `npx expo export --platform web` -> **All 25 screen bundles exported with 0 errors**
- **Backend Boot & Route Verification:** Server boots cleanly and handles all API routes.
