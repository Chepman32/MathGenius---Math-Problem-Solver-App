import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { useApp } from '../contexts/AppContext';
import Animated, { FadeInDown } from 'react-native-reanimated';

type HistoryScreenNavigationProp = StackNavigationProp<RootStackParamList, 'History'>;

interface Props {
  navigation: HistoryScreenNavigationProp;
}

const HistoryScreen: React.FC<Props> = ({ navigation }) => {
  const { recentProblems, clearHistory } = useApp();

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear all history? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: clearHistory,
        },
      ]
    );
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const getInputTypeIcon = (type: string) => {
    switch (type) {
      case 'handwriting':
        return '✏️';
      case 'photo':
        return '📷';
      case 'keyboard':
        return '⌨️';
      default:
        return '📝';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>History</Text>
        {recentProblems.length > 0 && (
          <TouchableOpacity onPress={handleClearHistory}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {recentProblems.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📚</Text>
            <Text style={styles.emptyText}>No problems solved yet</Text>
            <Text style={styles.emptySubtext}>
              Start solving problems to see them here
            </Text>
            <TouchableOpacity
              style={styles.startButton}
              onPress={() => navigation.navigate('Main')}
            >
              <Text style={styles.startButtonText}>Solve a Problem</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.countText}>
              {recentProblems.length} problem{recentProblems.length !== 1 ? 's' : ''} solved
            </Text>

            {recentProblems.map((problem, index) => (
              <Animated.View
                key={problem.id}
                entering={FadeInDown.duration(300).delay(index * 50)}
              >
                <TouchableOpacity
                  style={styles.problemCard}
                  onPress={() => navigation.navigate('Solution', { problem })}
                  activeOpacity={0.7}
                >
                  <View style={styles.problemHeader}>
                    <Text style={styles.inputTypeIcon}>
                      {getInputTypeIcon(problem.inputType)}
                    </Text>
                    <Text style={styles.dateText}>{formatDate(problem.timestamp)}</Text>
                  </View>

                  <Text style={styles.problemText} numberOfLines={2}>
                    {problem.input}
                  </Text>

                  {problem.solution && (
                    <View style={styles.answerContainer}>
                      <Text style={styles.answerLabel}>Answer:</Text>
                      <Text style={styles.answerText} numberOfLines={1}>
                        {problem.solution.finalAnswer}
                      </Text>
                    </View>
                  )}

                  <Text style={styles.viewDetailsText}>Tap to view details →</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </>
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
  clearText: {
    fontSize: 16,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  scrollContent: {
    padding: 20,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: '#6C5CE7',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  startButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  countText: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 16,
  },
  problemCard: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  problemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  inputTypeIcon: {
    fontSize: 20,
  },
  dateText: {
    fontSize: 12,
    color: '#636E72',
  },
  problemText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 12,
  },
  answerContainer: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  answerLabel: {
    fontSize: 12,
    color: '#636E72',
    marginBottom: 4,
  },
  answerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6C5CE7',
  },
  viewDetailsText: {
    fontSize: 12,
    color: '#6C5CE7',
    textAlign: 'right',
  },
});

export default HistoryScreen;
