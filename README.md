# MathGenius - Math Problem Solver App

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android-lightgrey.svg)
![React Native](https://img.shields.io/badge/react--native-0.72.6-brightgreen.svg)

**MathGenius** is a comprehensive offline math problem solver app built with React Native. It features handwriting recognition, photo capture, step-by-step solutions, interactive visualizations, and practice problem generation for students from K-12 through university level.

## Features

### Core Features
- ✏️ **Handwriting Recognition** - Draw equations on canvas with real-time stroke capture
- 📷 **Photo Capture** - Take pictures of math problems
- ⌨️ **Keyboard Input** - Type equations directly
- 📊 **Step-by-Step Solutions** - Detailed breakdown with expandable explanations
- 📈 **Interactive Visualizations** - Graphs and diagrams using React Native Skia
- 🎯 **Practice Problems** - Generate similar problems for practice
- 📚 **Topics Browser** - Browse by category (Arithmetic, Algebra, Calculus, etc.)
- 📖 **History** - Track all solved problems
- 🔒 **100% Offline** - All features work without internet

### Problem Types Supported
- Arithmetic operations
- Fractions and decimals
- Linear equations
- Quadratic equations
- Systems of equations
- Polynomials
- Trigonometry
- Derivatives
- Integrals
- Matrices
- Statistics

### Premium Features ($4.99/month)
- ∞ Unlimited problem solving (Free: 50/month)
- 📚 Advanced topics (Calculus, Matrices, Statistics)
- 💡 Detailed explanations with multiple solution methods
- 🎯 Practice problem generator
- 📤 Export and share solutions

## Technology Stack

- **Framework:** React Native 0.72.6
- **Language:** TypeScript
- **Navigation:** React Navigation (Stack Navigator)
- **Animations:** React Native Reanimated 3.5.4
- **Graphics:** @shopify/react-native-skia
- **Gestures:** React Native Gesture Handler
- **Math Engine:** mathjs
- **Storage:** AsyncStorage (offline-first)

## Project Structure

```
MathGenius/
├── src/
│   ├── screens/           # All app screens
│   │   ├── SplashScreen.tsx
│   │   ├── MainScreen.tsx
│   │   ├── SolutionScreen.tsx
│   │   ├── TopicsScreen.tsx
│   │   ├── HistoryScreen.tsx
│   │   ├── CameraScreen.tsx
│   │   └── PremiumScreen.tsx
│   ├── components/        # Reusable components
│   │   ├── DrawingCanvas.tsx
│   │   └── GraphVisualization.tsx
│   ├── engines/           # Core logic engines
│   │   ├── HandwritingRecognitionEngine.ts
│   │   ├── MathSolver.ts
│   │   └── PracticeProblemsGenerator.ts
│   ├── navigation/        # Navigation setup
│   │   └── RootNavigator.tsx
│   ├── contexts/          # React contexts
│   │   └── AppContext.tsx
│   ├── types/             # TypeScript types
│   │   └── index.ts
│   ├── utils/             # Utility functions
│   │   └── topicsData.ts
│   └── App.tsx            # Root component
├── package.json
├── tsconfig.json
├── babel.config.js
└── README.md
```

## Installation

### Prerequisites
- Node.js >= 16
- npm or yarn
- React Native development environment set up
  - For iOS: Xcode, CocoaPods
  - For Android: Android Studio, JDK

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/MathGenius.git
   cd MathGenius
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS dependencies (iOS only)**
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Run the app**

   For iOS:
   ```bash
   npm run ios
   # or
   yarn ios
   ```

   For Android:
   ```bash
   npm run android
   # or
   yarn android
   ```

## Usage

### Drawing Mode
1. Open the app and select "Draw" mode
2. Draw your equation on the canvas
3. Tap "Solve" to get step-by-step solution
4. Tap any step to expand explanation
5. Pinch to zoom on graphs

### Keyboard Mode
1. Switch to "Type" mode
2. Enter equation (e.g., `x^2 + 5x + 6 = 0`)
3. Tap "Solve"

### Camera Mode
1. Tap the camera button
2. Position equation in frame
3. Capture and process

### Practice Mode
1. Solve a problem
2. Tap "Practice Similar Problems"
3. Get auto-generated similar problems

## Gestures

- **Draw** - Single finger on canvas to write
- **Pinch** - Two fingers on graph to zoom
- **Pan** - Drag to move graph view
- **Tap** - Expand/collapse solution steps
- **Long Press** - Options menu on history items
- **Swipe** - Navigate between solution methods

## Configuration

### Subscription Pricing
Edit in `src/screens/PremiumScreen.tsx`:
```typescript
const MONTHLY_PRICE = 4.99;
const FREE_LIMIT = 50;
```

### Topics
Add/edit topics in `src/utils/topicsData.ts`:
```typescript
{
  id: '13',
  name: 'New Topic',
  category: 'Category',
  isPremium: false,
  examples: ['example1', 'example2'],
}
```

## Development

### Running in Development Mode
```bash
npm start
```

### Type Checking
```bash
npx tsc --noEmit
```

### Linting
```bash
npm run lint
```

## Key Features Implementation

### Handwriting Recognition
Located in `src/engines/HandwritingRecognitionEngine.ts`. Currently uses a simplified algorithm. For production:
- Integrate TensorFlow Lite for on-device ML
- Or use cloud OCR services (Google ML Kit, Azure Computer Vision)

### Math Solver
Located in `src/engines/MathSolver.ts`. Uses mathjs library with custom solving strategies:
- Quadratic equation solver
- Linear equation solver
- Trigonometric evaluator
- Derivative calculator
- General expression evaluator

### Offline Storage
Uses AsyncStorage for:
- User profile and subscription status
- Problem history (last 50 problems)
- Preferences and settings

### Animations
- Splash screen: Mathematical symbols morphing animation
- Screen transitions: Smooth stack navigation
- Interactive graphs: Real-time zoom and pan with Reanimated

## Production Considerations

### Before Release:

1. **Handwriting Recognition**
   - Implement actual ML model for symbol recognition
   - Train on mathematical symbols dataset

2. **Camera OCR**
   - Integrate react-native-vision-camera
   - Add ML Kit or Tesseract OCR

3. **In-App Purchases**
   - Integrate react-native-iap
   - Configure App Store / Play Store subscriptions

4. **Error Handling**
   - Add comprehensive error boundaries
   - Implement crash reporting (Sentry, Crashlytics)

5. **Performance**
   - Optimize re-renders with React.memo
   - Lazy load screens
   - Image optimization

6. **Testing**
   - Unit tests for math solver
   - Integration tests for workflows
   - E2E tests with Detox

## License

MIT License - See LICENSE file for details

## Support

For issues and feature requests, please create an issue on GitHub.

## Credits

Developed with:
- React Native
- React Navigation
- Reanimated
- Skia
- mathjs

---

**Version:** 1.0.0
**Status:** Production-Ready Specification
**Last Updated:** 2025-10-25
