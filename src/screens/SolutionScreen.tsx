import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Share,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { RootStackParamList, SolutionStep } from '../types';
import { useApp } from '../contexts/AppContext';
import GraphVisualization from '../components/GraphVisualization';
import PracticeProblemsGenerator from '../engines/PracticeProblemsGenerator';

type SolutionScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Solution'>;
type SolutionScreenRouteProp = RouteProp<RootStackParamList, 'Solution'>;

interface Props {
  navigation: SolutionScreenNavigationProp;
  route: SolutionScreenRouteProp;
}

const SolutionScreen: React.FC<Props> = ({ navigation, route }) => {
  const { problem } = route.params;
  const { userProfile } = useApp();
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());

  const toggleStep = (stepId: string) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(stepId)) {
      newExpanded.delete(stepId);
    } else {
      newExpanded.add(stepId);
    }
    setExpandedSteps(newExpanded);
  };

  const handleShare = async () => {
    try {
      const message = `Problem: ${problem.input}\n\nSolution: ${problem.solution?.finalAnswer}\n\nSolved with MathGenius`;
      await Share.share({ message });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handlePracticeSimilar = () => {
    if (!userProfile.isPremium) {
      navigation.navigate('Premium');
      return;
    }

    const practiceProblem = PracticeProblemsGenerator.generateSimilar(problem);
    navigation.navigate('Main');
  };

  if (!problem.solution) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>No solution available</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Solution</Text>
        <TouchableOpacity onPress={handleShare}>
          <Text style={styles.shareIcon}>↗</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInDown.duration(300)} style={styles.problemCard}>
          <Text style={styles.problemLabel}>Problem</Text>
          <Text style={styles.problemText}>{problem.input}</Text>
          <Text style={styles.inputTypeLabel}>
            Input: {problem.inputType === 'handwriting' ? '✏️ Handwritten' : '⌨️ Typed'}
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(300).delay(100)} style={styles.section}>
          <Text style={styles.sectionTitle}>Step-by-Step Solution</Text>

          {problem.solution.steps.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              isExpanded={expandedSteps.has(step.id)}
              onToggle={() => toggleStep(step.id)}
            />
          ))}
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(300).delay(200)} style={styles.answerCard}>
          <Text style={styles.answerLabel}>Final Answer</Text>
          <Text style={styles.answerText}>{problem.solution.finalAnswer}</Text>
        </Animated.View>

        {problem.solution.visualization && (
          <Animated.View entering={FadeInDown.duration(300).delay(300)}>
            <GraphVisualization data={problem.solution.visualization} />
          </Animated.View>
        )}

        {problem.solution.alternativeMethods && problem.solution.alternativeMethods.length > 0 && (
          <Animated.View entering={FadeInDown.duration(300).delay(400)} style={styles.section}>
            <Text style={styles.sectionTitle}>Alternative Methods</Text>
            {problem.solution.alternativeMethods.map((method, index) => (
              <View key={index} style={styles.methodCard}>
                <Text style={styles.methodTitle}>{method.name}</Text>
                <Text style={styles.methodHint}>Tap to view steps</Text>
              </View>
            ))}
          </Animated.View>
        )}

        <TouchableOpacity
          style={styles.practiceButton}
          onPress={handlePracticeSimilar}
        >
          <Text style={styles.practiceButtonText}>
            {userProfile.isPremium ? 'Practice Similar Problems' : '🔒 Practice (Premium)'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

interface StepCardProps {
  step: SolutionStep;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

const StepCard: React.FC<StepCardProps> = ({ step, index, isExpanded, onToggle }) => (
  <TouchableOpacity
    style={styles.stepCard}
    onPress={onToggle}
    activeOpacity={0.7}
  >
    <View style={styles.stepHeader}>
      <View style={styles.stepNumber}>
        <Text style={styles.stepNumberText}>{index + 1}</Text>
      </View>
      <View style={styles.stepContent}>
        <Text style={styles.stepDescription}>{step.description}</Text>
        <Text style={styles.stepExpression}>{step.expression}</Text>
      </View>
      {step.explanation && (
        <Text style={styles.expandIcon}>{isExpanded ? '▼' : '▶'}</Text>
      )}
    </View>

    {isExpanded && step.explanation && (
      <View style={styles.stepExplanation}>
        <Text style={styles.explanationText}>{step.explanation}</Text>
      </View>
    )}
  </TouchableOpacity>
);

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
  shareIcon: {
    fontSize: 24,
    color: '#6C5CE7',
  },
  scrollContent: {
    padding: 20,
  },
  problemCard: {
    backgroundColor: '#F8F9FA',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  problemLabel: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 8,
  },
  problemText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 12,
  },
  inputTypeLabel: {
    fontSize: 12,
    color: '#636E72',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 12,
  },
  stepCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#6C5CE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stepContent: {
    flex: 1,
  },
  stepDescription: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 4,
  },
  stepExpression: {
    fontSize: 16,
    color: '#2D3436',
    fontWeight: '500',
  },
  expandIcon: {
    fontSize: 12,
    color: '#B2BEC3',
    marginLeft: 8,
  },
  stepExplanation: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    marginLeft: 44,
  },
  explanationText: {
    fontSize: 14,
    color: '#636E72',
    lineHeight: 20,
  },
  answerCard: {
    backgroundColor: '#6C5CE7',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  answerLabel: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 8,
  },
  answerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  methodCard: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 4,
  },
  methodHint: {
    fontSize: 12,
    color: '#636E72',
  },
  practiceButton: {
    backgroundColor: '#00B894',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  practiceButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#636E72',
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SolutionScreen;
