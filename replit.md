# Field Monitor - Saffron Field Monitoring App

## Overview

Field Monitor is a single-user React Native mobile application built with Expo for monitoring saffron field conditions through sensor data. The app provides real-time visualization of soil nutrients (N, P, K, Ca, Mg), environmental conditions (temperature, humidity, EC, soil moisture, pH), and growth stage tracking. It uses mock sensor data for demonstration purposes and stores all data locally without requiring authentication or backend services.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React Native with Expo SDK 54
- **Navigation**: React Navigation v7 with bottom tab navigation (4 tabs: Dashboard, Graphs, Phenology, More)
- **UI Components**: Custom themed components with light/dark mode support
- **Animations**: React Native Reanimated for smooth interactions and spring animations
- **Charts**: react-native-chart-kit for data visualization
- **State Management**: Local React state with hooks (useState, useEffect)

**Design Decisions**:
- Tab-based navigation chosen for quick access to key features (field health, trends, growth stages, alerts)
- Transparent headers with blur effects on iOS for modern aesthetic
- Card-based layout for sensor readings to improve scannability
- Custom theming system to support light/dark modes consistently across the app

**Key UI Patterns**:
- ScrollView-based screens with safe area insets to handle notches and tab bars
- Pressable components with spring animations for tactile feedback
- Status badges (OPTIMAL/HIGH/LOW) with color coding for quick assessment
- Circular progress indicator for overall field health score

### Application Structure

**Core Screens**:
1. **Dashboard**: Real-time sensor readings with health score calculation, refresh capability, and AI recommendations modal
2. **Graphs**: Historical data visualization using multi-line charts for NPK trends and individual parameter tracking
3. **Phenology**: Growth stage timeline showing vegetative, flowering, and dormancy phases with temperature-based stage detection
4. **More**: Alert management system showing critical/warning notifications

**Data Flow**:
- Mock data generation functions simulate sensor readings with realistic variance
- Health score algorithm evaluates all 10 parameters against ideal ranges for saffron cultivation
- Alert system automatically generates warnings when parameters fall outside optimal ranges
- Historical data generation creates 7-day trend data for visualization

### Theming & Styling

**Color System**: Defined in `constants/theme.ts` with separate light/dark palettes
- Primary color: Green (#4ADE80 light, #22C55E dark) representing agriculture/growth
- Status colors: Green (optimal), Red (high), Orange (low)
- Background elevation system (root, default, secondary, tertiary) for visual hierarchy

**Spacing & Typography**: Consistent spacing scale (xs=4, sm=8, md=12, lg=16, xl=24, xxl=32) and typography styles (h1-h4, body, small) for design consistency

**Responsive Design**: Uses `useScreenInsets` hook to calculate proper padding based on header height, tab bar height, and safe area insets

### Error Handling

**Error Boundaries**: Class-based ErrorBoundary component catches rendering errors
- Development mode: Shows detailed error modal with stack trace
- Production mode: Shows user-friendly error screen with restart option
- Automatic app reload using `expo.reloadAppAsync()`

### Platform Considerations

**Cross-platform Support**: iOS, Android, and Web
- Conditional rendering for platform-specific features (e.g., BlurView only on iOS)
- KeyboardAwareScrollView falls back to regular ScrollView on web
- Gesture handling optimized per platform (edge-to-edge on Android, predictive back disabled)

**Build Configuration**:
- Expo's new architecture enabled for performance
- React Compiler experiments enabled
- Splash screen customization with light/dark variants

## External Dependencies

### Third-Party Libraries

**Navigation & UI**:
- `@react-navigation/native` & `@react-navigation/bottom-tabs`: Tab-based navigation system
- `react-native-safe-area-context`: Safe area handling for notched devices
- `react-native-gesture-handler`: Gesture recognition for interactions
- `expo-blur`: Blur effects for iOS headers and tab bars

**Animations & Graphics**:
- `react-native-reanimated`: High-performance animations with worklets
- `react-native-svg`: Vector graphics for icons and charts
- `react-native-chart-kit`: Data visualization library for line charts

**AI Integration** (Optional):
- `openai`: OpenAI API client for AI-powered recommendations
- Requires user-provided API key configured in settings
- Gracefully degrades when API key not available

**Input Handling**:
- `react-native-keyboard-controller`: Advanced keyboard management for forms

**Icons & Visual Assets**:
- `@expo/vector-icons`: Feather icon set for consistent iconography
- `expo-image`: Optimized image component

### Development Tools

**Code Quality**:
- ESLint with Expo config for linting
- Prettier for code formatting
- TypeScript for type safety

**Module Resolution**:
- `babel-plugin-module-resolver`: Enables `@/` path alias for imports

### Data Storage

**Local Storage**: All data stored in-memory (no persistence layer)
- Mock sensor data generated on-demand
- Settings and preferences stored locally (future enhancement)
- No database required for current implementation

**Future Consideration**: The app structure supports adding persistent storage (AsyncStorage or SQLite) or backend integration without major architectural changes. The mock data layer serves as an abstraction point for real sensor integration.

### API Integrations

**OpenAI API** (Optional):
- Purpose: Provides AI-powered crop recommendations based on sensor readings
- Authentication: User-provided API key
- Usage: Analyzes parameter deviations and suggests corrective actions
- Fallback: Generic advice shown when API key unavailable