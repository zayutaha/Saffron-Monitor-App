# Saffron Field Monitoring App - Design Guidelines

## Architecture Decisions

### Authentication
**No authentication required** - This is a single-user utility app for field monitoring. Data is stored locally with mock sensor readings.

Include a **Settings screen** (accessed via More tab) with:
- App preferences (units: Celsius/Fahrenheit, ppm/mg per L)
- Data refresh interval settings
- Threshold customization for alerts

### Navigation
**Tab Navigation** (4 tabs):
- Dashboard (Home icon) - primary landing screen
- Graphs (Chart icon) - historical data visualization  
- Phenology (Plant/Leaf icon) - growth stage timeline
- More (Grid/Menu icon) - alerts and settings

### Screen Specifications

#### 1. Dashboard Screen
**Purpose**: Real-time field health overview with live sensor readings

**Layout**:
- **Header**: Transparent with title "Field Monitor" centered, refresh icon button (top right)
- **Main content**: ScrollView with cards
  - Field Health Score card (top) - large circular progress indicator (75/100) with subtitle "Overall condition based on 9 sensors"
  - Live sensor reading cards (grid layout, 2 columns):
    - Each card shows: parameter name, current value, ideal range in gray text, status badge (OPTIMAL/HIGH/LOW)
    - Order: N, P, K, Ca, Mg, Temperature, Humidity, EC, Soil Moisture
  - "Last updated" timestamp at bottom in light gray
- **Safe Area**: Top inset = insets.top + Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- Rounded cards with subtle shadows
- Circular progress indicator for health score
- Status badges (pill-shaped, 8px border radius)
- Refresh button with rotation animation on press

---

#### 2. Graphs Screen
**Purpose**: Historical sensor data visualization with trend analysis

**Layout**:
- **Header**: Transparent with title "Sensor Trends", time range selector (24h/7d/30d) in header right
- **Main content**: ScrollView with chart cards
  - "NPK Levels Over Time" - multi-line chart (N=green, P=orange, K=blue) with legend
  - Individual charts for: Temperature, Humidity, EC, Soil Moisture
  - Each chart card has: title, date range subtitle, line chart with gradient fill
- **Safe Area**: Top inset = insets.top + Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- Line charts with smooth curves, grid lines, and axis labels
- Time range segmented control (iOS style)
- Chart legend with colored dots
- "View Details" link below each chart

---

#### 3. Phenology Screen
**Purpose**: Visual growth stage tracking with stage-specific parameter targets

**Layout**:
- **Header**: Default with title "Growth Stages"
- **Main content**: ScrollView
  - Current stage indicator card (top):
    - Large icon representing current stage
    - Stage name with "CURRENT" badge
    - Temperature-based auto-detection notice
  - Horizontal timeline showing 3 stages:
    - Vegetative Growth (14-20°C) - green dot
    - Flowering (23-27°C) - purple dot, emphasized if current
    - Dormancy (25-30°C) - yellow dot
  - "Optimal Ranges for Current Stage" expandable card:
    - Shows ideal N, P, K, temp, humidity for the active stage
    - Comparison with current readings
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- Timeline with connecting lines and stage dots
- Stage cards with temperature ranges and duration estimates
- Expandable sections for detailed parameter ranges

---

#### 4. Nutrition Status Screen
**Purpose**: Detailed NPK composition with AI-powered fertilization advice

**Layout**:
- **Header**: Default with title "Nutrition Status"
- **Main content**: ScrollView
  - "Real-time Composition" header with "LIVE" pulsing badge
  - NPK + Ca, Mg reading cards:
    - Parameter name, current value (bold), status badge, ideal range
    - **"Ask AI" button** (mint green, rounded) on each card
  - Soil PH card (gauge visualization)
  - Soil Moisture Level card (horizontal bar indicator)
  - "View Historical Data & Trends" link at bottom (navigates to Graphs)
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- "Ask AI" buttons trigger bottom sheet modal with ChatGPT recommendations
- Gauge component for PH (4.0-8.0 range, ideal 6.0-7.0 highlighted)
- Horizontal progress bars for moisture (0-100%)
- Animated "LIVE" badge with pulse effect

**AI Modal Specifications**:
- Bottom sheet slides up covering 70% of screen
- Header: Parameter name + "AI Recommendations", close button
- Loading state: spinner with "Analyzing..." text
- Content: ChatGPT response with specific fertilization advice
- Context sent to AI: current value, ideal range, growth stage, historical trend

---

#### 5. More/Alerts Screen
**Purpose**: Alert summary and app settings

**Layout**:
- **Header**: Default with title "Alerts & More"
- **Main content**: ScrollView
  - Alert summary card (top):
    - Three pill indicators: Critical (red), Warnings (orange), Resolved (green) with counts
    - If no active alerts: "No Active Alerts" empty state with checkmark icon
  - "View All History" link (navigates to alert history list)
  - Settings section:
    - Units & Preferences
    - Notification Settings
    - About & Help
- **Safe Area**: Top inset = Spacing.xl, Bottom inset = tabBarHeight + Spacing.xl

**Components**:
- Alert count badges
- Empty state illustration
- Settings list items with right chevron

---

## Design System

### Color Palette
- **Primary (Accent)**: Mint green (#4ADE80 or similar) - used for "Ask AI" buttons, active states, optimal status
- **Background**: Off-white (#F9FAFB)
- **Card Background**: White (#FFFFFF)
- **Text Primary**: Dark gray (#1F2937)
- **Text Secondary**: Medium gray (#6B7280)
- **Status Colors**:
  - Optimal: Green (#10B981)
  - High: Red (#EF4444)
  - Low: Orange (#F59E0B)
  - Warning: Amber (#F59E0B)
  - Critical: Red (#DC2626)

### Typography
- **System Font**: Default iOS (SF Pro) / Android (Roboto)
- **Sizes**:
  - Header: 28px, Bold
  - Card Title: 18px, Semibold
  - Body: 16px, Regular
  - Caption: 14px, Regular
  - Status Badge: 12px, Medium (uppercase)

### Component Styling
- **Cards**: 
  - Border radius: 16px
  - Padding: 16px
  - Shadow: shadowOffset {width: 0, height: 2}, shadowOpacity: 0.05, shadowRadius: 8
  - Background: white
  - Spacing between cards: 16px

- **Status Badges**:
  - Border radius: 8px
  - Padding: 4px 12px
  - Font size: 12px, uppercase, medium weight
  - Background opacity: 0.1 of status color, text color: full status color

- **Buttons**:
  - "Ask AI": Mint green background, white text, 12px border radius, 12px padding vertical
  - Icon buttons: 40x40 touch target, icon size 24px
  - Visual feedback: 0.6 opacity on press

- **Charts**:
  - Line width: 2px
  - Grid color: Light gray (#E5E7EB)
  - Gradient fill: Status color with 0.1 opacity
  - Y-axis labels: 12px, gray
  - X-axis: dates formatted as "MMM DD"

### Icons
- Use **Feather icons** from @expo/vector-icons
- Consistent size: 24px for tab bar, 20px for cards
- Dashboard tab: home
- Graphs tab: bar-chart-2
- Phenology tab: trending-up  
- More tab: grid

### Visual Feedback
- All touchable elements: opacity 0.6 on press
- "Ask AI" buttons: scale to 0.95 on press
- Refresh button: rotate 360° animation
- "LIVE" badge: continuous pulse animation (scale 1.0 to 1.1)

### Accessibility
- Minimum touch target: 44x44 pixels
- Status conveyed through both color AND text labels
- Color contrast ratio: 4.5:1 for text
- VoiceOver labels for all interactive elements

### Safe Area Handling
- **With tab bar**: bottom inset = tabBarHeight + Spacing.xl
- **Transparent header**: top inset = insets.top + Spacing.xl
- **Standard header**: top inset = Spacing.xl
- Horizontal padding: Spacing.lg (16px)