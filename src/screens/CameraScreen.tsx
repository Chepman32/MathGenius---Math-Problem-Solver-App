import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Image,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, MathProblem } from '../types';
import { useApp } from '../contexts/AppContext';
import MathSolver from '../engines/MathSolver';

type CameraScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Camera'>;

interface Props {
  navigation: CameraScreenNavigationProp;
}

const CameraScreen: React.FC<Props> = ({ navigation }) => {
  const { userProfile, addProblem } = useApp();
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCapture = () => {
    // Simulate camera capture
    // In production, use react-native-vision-camera
    Alert.alert(
      'Camera Feature',
      'Camera feature requires device camera access. For demo purposes, we will use a sample equation.',
      [
        {
          text: 'OK',
          onPress: () => {
            setCapturedImage('sample');
            processImage();
          },
        },
      ]
    );
  };

  const processImage = async () => {
    if (!userProfile.isPremium && userProfile.problemsSolvedThisMonth >= 50) {
      navigation.navigate('Premium');
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate OCR processing
      // In production, use ML Kit or cloud OCR service
      await new Promise(resolve => setTimeout(resolve, 1500));

      const equation = 'x^2 + 4x + 4 = 0'; // Sample equation from "photo"
      const solution = MathSolver.solve(equation);

      const problem: MathProblem = {
        id: Date.now().toString(),
        input: equation,
        inputType: 'photo',
        timestamp: Date.now(),
        solution,
      };

      await addProblem(problem);

      navigation.navigate('Solution', { problem });
    } catch (error) {
      Alert.alert('Error', 'Failed to process image. Please try again.');
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Photo Capture</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.cameraPreview}>
          {capturedImage ? (
            <View style={styles.capturedImageContainer}>
              <Text style={styles.capturedImageText}>Image Captured</Text>
              <Text style={styles.processingText}>
                {isProcessing ? 'Processing...' : 'Ready to process'}
              </Text>
            </View>
          ) : (
            <View style={styles.placeholderContainer}>
              <Text style={styles.cameraIcon}>📷</Text>
              <Text style={styles.placeholderText}>Position equation in frame</Text>
            </View>
          )}
        </View>

        <View style={styles.instructions}>
          <Text style={styles.instructionsTitle}>Tips for best results:</Text>
          <Text style={styles.instructionItem}>• Ensure good lighting</Text>
          <Text style={styles.instructionItem}>• Keep equation centered</Text>
          <Text style={styles.instructionItem}>• Avoid shadows and glare</Text>
          <Text style={styles.instructionItem}>• Write clearly if handwritten</Text>
        </View>

        <View style={styles.actions}>
          {!capturedImage ? (
            <TouchableOpacity style={styles.captureButton} onPress={handleCapture}>
              <Text style={styles.captureButtonText}>Capture</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.retakeButton}
                onPress={() => setCapturedImage(null)}
              >
                <Text style={styles.retakeButtonText}>Retake</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.processButton, isProcessing && styles.processButtonDisabled]}
                onPress={processImage}
                disabled={isProcessing}
              >
                <Text style={styles.processButtonText}>
                  {isProcessing ? 'Processing...' : 'Process'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  backIcon: {
    fontSize: 24,
    color: '#2D3436',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  cameraPreview: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#DFE6E9',
    borderStyle: 'dashed',
  },
  placeholderContainer: {
    alignItems: 'center',
  },
  cameraIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  placeholderText: {
    fontSize: 16,
    color: '#636E72',
  },
  capturedImageContainer: {
    alignItems: 'center',
  },
  capturedImageText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 8,
  },
  processingText: {
    fontSize: 14,
    color: '#636E72',
  },
  instructions: {
    backgroundColor: '#E8F4F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 8,
  },
  instructionItem: {
    fontSize: 14,
    color: '#636E72',
    marginVertical: 4,
  },
  actions: {
    marginBottom: 20,
  },
  captureButton: {
    backgroundColor: '#6C5CE7',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  captureButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  retakeButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#6C5CE7',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  retakeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6C5CE7',
  },
  processButton: {
    flex: 1,
    backgroundColor: '#6C5CE7',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  processButtonDisabled: {
    backgroundColor: '#B2BEC3',
  },
  processButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default CameraScreen;
