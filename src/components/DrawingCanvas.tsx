import React, { useState } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity, Text } from 'react-native';
import { Canvas, Path, Skia, SkPath } from '@shopify/react-native-skia';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { DrawingStroke } from '../types';

const { width, height } = Dimensions.get('window');
const CANVAS_HEIGHT = 400;

interface Props {
  onStrokesChange: (strokes: DrawingStroke[]) => void;
}

const DrawingCanvas: React.FC<Props> = ({ onStrokesChange }) => {
  const [paths, setPaths] = useState<SkPath[]>([]);
  const [strokes, setStrokes] = useState<DrawingStroke[]>([]);
  const [currentPath, setCurrentPath] = useState<SkPath | null>(null);

  const pan = Gesture.Pan()
    .onStart((event) => {
      const newPath = Skia.Path.Make();
      newPath.moveTo(event.x, event.y);
      setCurrentPath(newPath);
    })
    .onUpdate((event) => {
      if (currentPath) {
        const updatedPath = currentPath.copy();
        updatedPath.lineTo(event.x, event.y);
        setCurrentPath(updatedPath);
      }
    })
    .onEnd((event) => {
      if (currentPath) {
        setPaths([...paths, currentPath]);

        // Create stroke record
        const newStroke: DrawingStroke = {
          points: [],
          timestamp: Date.now(),
        };

        const newStrokes = [...strokes, newStroke];
        setStrokes(newStrokes);
        onStrokesChange(newStrokes);
        setCurrentPath(null);
      }
    });

  const clearCanvas = () => {
    setPaths([]);
    setStrokes([]);
    setCurrentPath(null);
    onStrokesChange([]);
  };

  const undoLast = () => {
    if (paths.length > 0) {
      const newPaths = paths.slice(0, -1);
      const newStrokes = strokes.slice(0, -1);
      setPaths(newPaths);
      setStrokes(newStrokes);
      onStrokesChange(newStrokes);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.canvasContainer}>
        <GestureDetector gesture={pan}>
          <Canvas style={styles.canvas}>
            {paths.map((path, index) => (
              <Path
                key={index}
                path={path}
                color="#2D3436"
                style="stroke"
                strokeWidth={3}
                strokeCap="round"
                strokeJoin="round"
              />
            ))}
            {currentPath && (
              <Path
                path={currentPath}
                color="#2D3436"
                style="stroke"
                strokeWidth={3}
                strokeCap="round"
                strokeJoin="round"
              />
            )}
          </Canvas>
        </GestureDetector>
        <Text style={styles.hint}>Draw your equation here</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.button} onPress={undoLast}>
          <Text style={styles.buttonText}>Undo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={clearCanvas}>
          <Text style={[styles.buttonText, styles.clearButtonText]}>Clear</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  canvasContainer: {
    height: CANVAS_HEIGHT,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#DFE6E9',
    position: 'relative',
  },
  canvas: {
    flex: 1,
  },
  hint: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    textAlign: 'center',
    color: '#B2BEC3',
    fontSize: 16,
    pointerEvents: 'none',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    backgroundColor: '#6C5CE7',
    minWidth: 120,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  clearButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#6C5CE7',
  },
  clearButtonText: {
    color: '#6C5CE7',
  },
});

export default DrawingCanvas;
