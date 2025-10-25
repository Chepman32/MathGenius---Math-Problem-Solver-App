import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import { Canvas, Line, Path, Skia, Circle, Text as SkiaText, useFont } from '@shopify/react-native-skia';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { VisualizationData } from '../types';

const { width } = Dimensions.get('window');
const GRAPH_SIZE = width - 40;
const PADDING = 40;

interface Props {
  data: VisualizationData;
}

const GraphVisualization: React.FC<Props> = ({ data }) => {
  const [scale, setScale] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  const scaleValue = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  // Pinch gesture for zoom
  const pinchGesture = Gesture.Pinch()
    .onUpdate((event) => {
      scaleValue.value = Math.max(0.5, Math.min(event.scale, 3));
      setScale(scaleValue.value);
    });

  // Pan gesture for moving graph
  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
      setOffsetX(event.translationX);
      setOffsetY(event.translationY);
    });

  const composedGesture = Gesture.Simultaneous(pinchGesture, panGesture);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scaleValue.value },
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  if (data.type !== 'graph' || !data.equation) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholder}>Visualization not available</Text>
      </View>
    );
  }

  const { a = 1, b = 0, c = 0 } = data.data;

  // Generate parabola points for quadratic
  const points = [];
  for (let x = -10; x <= 10; x += 0.1) {
    const y = a * x * x + b * x + c;
    if (Math.abs(y) < 50) {
      points.push({ x, y });
    }
  }

  // Convert mathematical coordinates to canvas coordinates
  const toCanvasX = (x: number) => (x + 10) * (GRAPH_SIZE - 2 * PADDING) / 20 + PADDING;
  const toCanvasY = (y: number) => GRAPH_SIZE / 2 - y * 10;

  // Create path for the parabola
  const path = Skia.Path.Make();
  if (points.length > 0) {
    path.moveTo(toCanvasX(points[0].x), toCanvasY(points[0].y));
    points.forEach(point => {
      path.lineTo(toCanvasX(point.x), toCanvasY(point.y));
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Graph: {data.equation}</Text>
      <Text style={styles.hint}>Pinch to zoom, drag to pan</Text>

      <GestureDetector gesture={composedGesture}>
        <Animated.View style={[styles.canvasContainer, animatedStyle]}>
          <Canvas style={styles.canvas}>
            {/* X and Y axes */}
            <Line
              p1={{ x: PADDING, y: GRAPH_SIZE / 2 }}
              p2={{ x: GRAPH_SIZE - PADDING, y: GRAPH_SIZE / 2 }}
              color="#B2BEC3"
              strokeWidth={2}
            />
            <Line
              p1={{ x: GRAPH_SIZE / 2, y: PADDING }}
              p2={{ x: GRAPH_SIZE / 2, y: GRAPH_SIZE - PADDING }}
              color="#B2BEC3"
              strokeWidth={2}
            />

            {/* Grid lines */}
            {[-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].map(x => (
              <Line
                key={`v-${x}`}
                p1={{ x: toCanvasX(x), y: PADDING }}
                p2={{ x: toCanvasX(x), y: GRAPH_SIZE - PADDING }}
                color="#E8E8E8"
                strokeWidth={1}
              />
            ))}

            {/* Plot the function */}
            <Path
              path={path}
              color="#6C5CE7"
              style="stroke"
              strokeWidth={3}
            />

            {/* Origin point */}
            <Circle
              cx={GRAPH_SIZE / 2}
              cy={GRAPH_SIZE / 2}
              r={4}
              color="#FF6B6B"
            />
          </Canvas>
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 4,
  },
  hint: {
    fontSize: 12,
    color: '#636E72',
    marginBottom: 12,
  },
  placeholder: {
    fontSize: 14,
    color: '#B2BEC3',
    textAlign: 'center',
    padding: 20,
  },
  canvasContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    overflow: 'hidden',
  },
  canvas: {
    width: GRAPH_SIZE,
    height: GRAPH_SIZE,
  },
});

export default GraphVisualization;
