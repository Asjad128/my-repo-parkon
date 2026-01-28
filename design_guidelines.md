# Smart Parking App Design Guidelines

## Brand Identity

**Personality**: Urban, efficient, trustworthy - built for metro city users who need fast parking decisions with confidence.

**Visual Direction**: Clean, modern metropolitan aesthetic with:
- Google Maps-style interface (familiar, trusted)
- Rounded cards with subtle elevation
- High contrast for outdoor readability
- Safety/trust indicators prominent
- Green/blue accent system (availability = green, trust = blue)

**Memorable Element**: The QR access experience - oversized, glowing QR codes that feel futuristic and secure.

---

## Navigation Architecture

**Two Separate Apps**: Driver App and Provider Dashboard

### Driver App (Root: Tab Navigation - 3 tabs)
- **Home** (Map view)
- **Bookings** (Active & history)
- **Profile** (Settings, payment methods, help)

### Provider Dashboard (Root: Drawer Navigation)
Drawer contains:
- Dashboard Home
- Parking Configuration
- Live Bookings
- Earnings & Reports
- Settings

---

## Screen-by-Screen Specifications

### DRIVER APP

**1. Login & Registration**
- Stack-only flow (modal fullscreen)
- Header: None
- Layout: Centered form with large logo at top
- Components: Phone/email input, OTP input screen (4-6 digit), CTA button
- Safe area: top = insets.top + Spacing.xl, bottom = insets.bottom + Spacing.xl

**2. Home (Map Screen)**
- Tab: Home
- Header: Transparent with search icon (right)
- Layout: Full-screen map (Google Maps SDK)
- Floating elements:
  - Current location button (top right, below header)
  - "Find Parking" FAB (bottom center, above tab bar)
  - Location search bar (top, below header, slides down when tapped)
- Safe area: FAB bottom = tabBarHeight + Spacing.xl

**3. Search & Filters**
- Modal sheet (slides up from bottom)
- Header: "Filter Parking" with close icon
- Layout: Scrollable form
- Components: Location autocomplete, time picker, vehicle type chips (2W/4W/EV), distance slider (0-10km), price range slider
- Submit button: Fixed at bottom of modal

**4. Search Results**
- Push screen from Home
- Header: Back button (left), "12 spots nearby" title, map toggle (right)
- Layout: Scrollable list of cards
- Each card shows:
  - Thumbnail image (left)
  - Name, distance, price/hr (center)
  - Rating stars + safety icons (bottom)
  - "Book" button (right)
- Empty state: "No parking spots found" with illustration
- Safe area: top = headerHeight + Spacing.xl, bottom = insets.bottom + Spacing.xl

**5. Parking Spot Preview**
- Push screen
- Header: Back button, spot name, favorite icon (right)
- Layout: Scrollable
  - Map snapshot (top)
  - Photo carousel
  - Details section (price, rating, amenities with icons)
  - Rules section
  - Fixed "Book Now" button at bottom
- Safe area: bottom = insets.bottom + Spacing.xl

**6. Booking & Payment**
- Modal fullscreen
- Header: Close (left), "Confirm Booking" title
- Layout: Scrollable form
  - Time selection (start/end with pickers)
  - Price breakdown card
  - Payment method selector (cards saved, UPI, wallet)
  - "Pay ₹XXX" button fixed at bottom
- Safe area: bottom = insets.bottom + Spacing.xl

**7. QR Access Screen**
- Push screen (becomes active booking view)
- Header: Transparent, close button (right)
- Layout: Centered content
  - Extra large QR code (60% screen width)
  - Glowing border animation
  - Countdown timer below
  - Booking details card at bottom
- Background: Gradient (dark top to accent bottom)
- Safe area: top = insets.top + Spacing.xl

**8. Exit & Rating**
- Modal sheet
- Header: "How was your experience?"
- Layout: Star rating (large, 5 stars), quick feedback chips (Clean, Safe, Easy Access), optional text input
- Submit button: "Submit & Exit"

### PROVIDER DASHBOARD

**9. Provider Login & Onboarding**
- Stack-only flow
- Multi-step form:
  - Business details (name, type, contact)
  - Map location picker
  - Slot count input (2W/4W/EV)
  - Pricing input
- Progress indicator at top
- "Next" button fixed at bottom

**10. AI Verification Status**
- Fullscreen with illustration
- Shows progress wheel with percentage
- "Approval Confidence: 85%" in large text
- Status messages below
- Refreshes automatically

**11. Dashboard Home**
- Drawer: Dashboard
- Header: Menu icon (left), "Dashboard" title, notifications (right)
- Layout: Scrollable grid of metric cards
  - Total slots (icon + number)
  - Live occupancy (progress ring)
  - Today's bookings (count)
  - Earnings summary (₹ amount)
- Safe area: top = headerHeight + Spacing.xl

**12. Parking Configuration**
- Drawer: Configuration
- Header: Menu icon, "Parking Setup"
- Layout: Scrollable form
  - Pricing inputs (hourly rates for 2W/4W/EV)
  - Time availability toggle + time pickers
  - Safety features checkboxes (CCTV, Guard, Lighting)
- Save button: Fixed at bottom

**13. Live Bookings View**
- Drawer: Live Bookings
- Header: Menu icon, "Active Bookings", refresh icon (right)
- Layout: List of booking cards
  - Vehicle type icon + plate number
  - Entry time, duration
  - Status badge (In Progress / Completed)
  - QR scan status indicator
- Empty state: "No active bookings"
- Auto-refreshes every 30s

**14. Earnings & Reports**
- Drawer: Earnings
- Header: Menu icon, "Earnings", date filter (right)
- Layout: Scrollable
  - Period selector tabs (Daily/Weekly/Monthly)
  - Earnings chart
  - Payout history list
- Safe area: top = headerHeight + Spacing.xl

---

## Color Palette

**Light Mode**:
- Primary: #00C853 (vibrant green - availability)
- Secondary: #2196F3 (trust blue)
- Background: #F5F5F5
- Surface: #FFFFFF
- Text Primary: #212121
- Text Secondary: #757575
- Border: #E0E0E0
- Error: #F44336
- Warning: #FF9800
- Success: #4CAF50

**Dark Mode**:
- Primary: #00E676
- Secondary: #42A5F5
- Background: #121212
- Surface: #1E1E1E
- Text Primary: #FFFFFF
- Text Secondary: #B0B0B0
- Border: #2C2C2C
- Error: #EF5350
- Warning: #FFA726
- Success: #66BB6A

**Semantic Colors**:
- Available spots: Primary green
- Occupied: #9E9E9E
- Safety indicator: Secondary blue
- Premium/Featured: #FFB300 (gold)

---

## Typography

**Font**: System default (SF Pro for iOS, Roboto for Android) for maximum readability on maps

**Type Scale**:
- Hero: 32px Bold (Dashboard metrics)
- H1: 24px Bold (Screen titles)
- H2: 20px Semibold (Section headers)
- Body: 16px Regular (Main content)
- Caption: 14px Regular (Metadata)
- Small: 12px Regular (Labels)

---

## Visual Design

- Icons: Feather icon set from @expo/vector-icons
- Corner radius: 12px for cards, 8px for buttons, 20px for FAB
- Touchable feedback: Opacity 0.7 on press
- Floating buttons: shadowOffset {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2
- Card elevation: subtle 1px border in light mode, slight glow in dark mode
- Map markers: Custom green/blue pins with parking icon

---

## Assets to Generate

**App Assets**:
- `icon.png` - Green parking "P" symbol with blue background (app icon)
- `splash-icon.png` - Same as icon, centered on solid background

**Empty States**:
- `empty-search.png` - Illustration of city skyline with search icon (Search Results screen)
- `empty-bookings.png` - Illustration of parked car with checkmark (Bookings tab)
- `empty-live-bookings.png` - Illustration of empty parking lot (Provider Live Bookings)

**Onboarding/Success**:
- `verification-pending.png` - Illustration of document with magnifying glass (AI Verification screen)
- `booking-success.png` - Illustration of car entering garage with checkmark (Post-payment success)

**Profile/Settings**:
- `default-avatar.png` - Simple user silhouette on circular blue background (Profile screen)

**Safety Icons** (small, 24x24):
- `cctv-icon.png` - Camera symbol (parking spot cards)
- `guard-icon.png` - Shield with person (parking spot cards)
- `lighting-icon.png` - Light bulb (parking spot cards)

All illustrations should be:
- Minimal, line-art style with 2-3 colors max
- Green/blue accent colors matching palette
- Urban/metropolitan theme (buildings, roads, vehicles)
- Optimistic and trustworthy tone