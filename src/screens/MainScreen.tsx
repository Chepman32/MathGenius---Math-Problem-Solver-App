import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, DrawingStroke, MathProblem } from '../types';
import { useApp } from '../contexts/AppContext';
import DrawingCanvas from '../components/DrawingCanvas';
import HandwritingRecognitionEngine from '../engines/HandwritingRecognitionEngine';
import MathSolver from '../engines/MathSolver';

const { width } = Dimensions.get('window');

type MainScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

interface Props {
  navigation: MainScreenNavigationProp;
}

const MainScreen: React.FC<Props> = ({ navigation }) => {
  const { userProfile, recentProblems, addProblem } = useApp();
  const [inputMode, setInputMode] = useState<'handwriting' | 'keyboard'>('handwriting');
  const [keyboardInput, setKeyboardInput] = useState('');
  const [strokes, setStrokes] = useState<DrawingStroke[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSolve = async () => {
    if (isProcessing) return;

    // Check premium limits
    if (!userProfile.isPremium && userProfile.problemsSolvedThisMonth >= 50) {
      navigation.navigate('Premium');
      return;
    }

    setIsProcessing(true);

    try {
      let equation = '';

      if (inputMode === 'handwriting') {
        if (strokes.length === 0) {
          alert('Please draw an equation first');
          setIsProcessing(false);
          return;
        }
        equation = HandwritingRecognitionEngine.recognize(strokes);
      } else {
        if (!keyboardInput.trim()) {
          alert('Please enter an equation');
          setIsProcessing(false);
          return;
        }
        equation = keyboardInput.trim();
      }

      const solution = MathSolver.solve(equation);

      const problem: MathProblem = {
        id: Date.now().toString(),
        input: equation,
        inputType: inputMode,
        timestamp: Date.now(),
        solution,
      };

      await addProblem(problem);

      navigation.navigate('Solution', { problem });
    } catch (error) {
      alert('Error solving problem. Please check your input.');
      console.error(error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOpenCamera = () => {
    navigation.navigate('Camera');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>MG</Text>
            </View>
            <Text style={styles.title}>MathGenius</Text>
          </View>

          <TouchableOpacity
            style={styles.premiumBadge}
            onPress={() => navigation.navigate('Premium')}
          >
            <Text style={styles.premiumText}>
              {userProfile.isPremium ? 'Premium' : 'Free'}
            </Text>
            {!userProfile.isPremium && (
              <Text style={styles.limitText}>
                {userProfile.problemsSolvedThisMonth}/50
              </Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.modeSelector}>
          <TouchableOpacity
            style={[
              styles.modeButton,
              inputMode === 'handwriting' && styles.modeButtonActive,
            ]}
            onPress={() => setInputMode('handwriting')}
          >
            <Text
              style={[
                styles.modeButtonText,
                inputMode === 'handwriting' && styles.modeButtonTextActive,
              ]}
            >
              Draw
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.modeButton,
              inputMode === 'keyboard' && styles.modeButtonActive,
            ]}
            onPress={() => setInputMode('keyboard')}
          >
            <Text
              style={[
                styles.modeButtonText,
                inputMode === 'keyboard' && styles.modeButtonTextActive,
              ]}
            >
              Type
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputSection}>
          {inputMode === 'handwriting' ? (
            <DrawingCanvas onStrokesChange={setStrokes} />
          ) : (
            <TextInput
              style={styles.textInput}
              value={keyboardInput}
              onChangeText={setKeyboardInput}
              placeholder="Enter equation (e.g., x^2 + 5x + 6 = 0)"
              placeholderTextColor="#B2BEC3"
              multiline
            />
          )}
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.cameraButton} onPress={handleOpenCamera}>
            <Text style={styles.cameraButtonText}>📷 Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.solveButton, isProcessing && styles.solveButtonDisabled]}
            onPress={handleSolve}
            disabled={isProcessing}
          >
            <Text style={styles.solveButtonText}>
              {isProcessing ? 'Solving...' : 'Solve'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('History')}
          >
            <Text style={styles.quickActionIcon}>📚</Text>
            <Text style={styles.quickActionText}>History</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('Topics')}
          >
            <Text style={styles.quickActionIcon}>📖</Text>
            <Text style={styles.quickActionText}>Topics</Text>
          </TouchableOpacity>
        </View>

        {recentProblems.length > 0 && (
          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Recent Problems</Text>
            {recentProblems.slice(0, 3).map((problem) => (
              <TouchableOpacity
                key={problem.id}
                style={styles.recentItem}
                onPress={() => navigation.navigate('Solution', { problem })}
              >
                <Text style={styles.recentItemText} numberOfLines={1}>
                  {problem.input}
                </Text>
                <Text style={styles.recentItemDate}>
                  {new Date(problem.timestamp).toLocaleDateString()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  premiumBadge: {
    backgroundColor: '#FFF3CD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  premiumText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#856404',
  },
  limitText: {
    fontSize: 10,
    color: '#856404',
    marginTop: 2,
  },
  modeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modeButtonActive: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  modeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#636E72',
  },
  modeButtonTextActive: {
    color: '#6C5CE7',
  },
  inputSection: {
    marginBottom: 20,
  },
  textInput: {
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#DFE6E9',
    padding: 16,
    fontSize: 18,
    color: '#2D3436',
    minHeight: 120,
    textAlignVertical: 'top',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  cameraButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#6C5CE7',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  cameraButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6C5CE7',
  },
  solveButton: {
    flex: 1,
    backgroundColor: '#6C5CE7',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  solveButtonDisabled: {
    backgroundColor: '#B2BEC3',
  },
  solveButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  quickActionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2D3436',
  },
  recentSection: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 12,
  },
  recentItem: {
    backgroundColor: '#F5F5F5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recentItemText: {
    fontSize: 16,
    color: '#2D3436',
    flex: 1,
    marginRight: 12,
  },
  recentItemDate: {
    fontSize: 12,
    color: '#636E72',
  },
});

export default MainScreen;
