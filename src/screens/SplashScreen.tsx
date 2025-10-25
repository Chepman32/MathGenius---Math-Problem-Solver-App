import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { Canvas, Group, Path, Circle, useFont } from '@shopify/react-native-skia';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

const { width, height } = Dimensions.get('window');

type SplashScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Splash'>;

interface Props {
  navigation: SplashScreenNavigationProp;
}

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const symbolsOpacity = useSharedValue(0);
  const brainOpacity = useSharedValue(0);
  const logoScale = useSharedValue(0);
  const neuronOpacity = useSharedValue(0);

  useEffect(() => {
    startAnimation();
  }, []);

  const navigateToMain = () => {
    navigation.replace('Main');
  };

  const startAnimation = () => {
    // Phase 1: Show mathematical symbols
    symbolsOpacity.value = withTiming(1, { duration: 800 });

    // Phase 2: Form brain shape
    brainOpacity.value = withDelay(
      1000,
      withTiming(1, { duration: 600 })
    );

    // Phase 3: Transform to MG logo
    logoScale.value = withDelay(
      1800,
      withSequence(
        withTiming(1.2, { duration: 400, easing: Easing.out(Easing.ease) }),
        withTiming(1, { duration: 200 })
      )
    );

    // Phase 4: Neurons firing effect
    neuronOpacity.value = withDelay(
      2200,
      withSequence(
        withTiming(1, { duration: 300 }),
        withTiming(0, { duration: 300 }),
        withTiming(1, { duration: 300 }),
        withTiming(0, { duration: 300 }, () => {
          runOnJS(navigateToMain)();
        })
      )
    );
  };

  const symbolsAnimatedStyle = useAnimatedStyle(() => ({
    opacity: symbolsOpacity.value,
  }));

  const brainAnimatedStyle = useAnimatedStyle(() => ({
    opacity: brainOpacity.value,
  }));

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoScale.value,
    transform: [{ scale: logoScale.value }],
  }));

  const neuronAnimatedStyle = useAnimatedStyle(() => ({
    opacity: neuronOpacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.symbolsContainer, symbolsAnimatedStyle]}>
        <MathSymbol symbol="π" x={50} y={100} />
        <MathSymbol symbol="∫" x={150} y={80} />
        <MathSymbol symbol="√" x={250} y={120} />
        <MathSymbol symbol="∑" x={100} y={200} />
        <MathSymbol symbol="∞" x={200} y={180} />
        <MathSymbol symbol="x²" x={300} y={160} />
      </Animated.View>

      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <View style={styles.logo}>
          <Animated.Text style={styles.logoText}>MG</Animated.Text>
        </View>
      </Animated.View>

      <Animated.View style={[styles.neuronContainer, neuronAnimatedStyle]}>
        <Canvas style={styles.neuronCanvas}>
          <Circle cx={width / 2 - 30} cy={height / 2} r={3} color="#6C5CE7" />
          <Circle cx={width / 2 + 30} cy={height / 2} r={3} color="#6C5CE7" />
          <Circle cx={width / 2} cy={height / 2 - 40} r={3} color="#6C5CE7" />
          <Circle cx={width / 2} cy={height / 2 + 40} r={3} color="#6C5CE7" />
        </Canvas>
      </Animated.View>
    </View>
  );
};

const MathSymbol: React.FC<{ symbol: string; x: number; y: number }> = ({ symbol, x, y }) => (
  <Animated.Text style={[styles.symbol, { left: x, top: y }]}>{symbol}</Animated.Text>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  symbolsContainer: {
    position: 'absolute',
    width: width,
    height: height,
  },
  symbol: {
    position: 'absolute',
    fontSize: 40,
    color: '#6C5CE7',
    fontWeight: 'bold',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  neuronContainer: {
    position: 'absolute',
    width: width,
    height: height,
  },
  neuronCanvas: {
    flex: 1,
  },
});

export default SplashScreen;
