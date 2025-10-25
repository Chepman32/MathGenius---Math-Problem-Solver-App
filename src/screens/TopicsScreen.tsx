import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, MathProblem } from '../types';
import { useApp } from '../contexts/AppContext';
import { TOPICS, CATEGORIES } from '../utils/topicsData';
import MathSolver from '../engines/MathSolver';
import Animated, { FadeInDown } from 'react-native-reanimated';

type TopicsScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Topics'>;

interface Props {
  navigation: TopicsScreenNavigationProp;
}

const TopicsScreen: React.FC<Props> = ({ navigation }) => {
  const { userProfile, addProblem } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredTopics =
    selectedCategory === 'All'
      ? TOPICS
      : TOPICS.filter(topic => topic.category === selectedCategory);

  const handleExamplePress = async (example: string, topicName: string) => {
    if (userProfile.problemsSolvedThisMonth >= 50 && !userProfile.isPremium) {
      navigation.navigate('Premium');
      return;
    }

    try {
      const solution = MathSolver.solve(example);

      const problem: MathProblem = {
        id: Date.now().toString(),
        input: example,
        inputType: 'keyboard',
        timestamp: Date.now(),
        solution,
      };

      await addProblem(problem);
      navigation.navigate('Solution', { problem });
    } catch (error) {
      console.error('Error solving example:', error);
    }
  };

  const handleTopicPress = (topic: any) => {
    if (topic.isPremium && !userProfile.isPremium) {
      navigation.navigate('Premium');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Topics</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
        <View style={styles.categoriesContainer}>
          {CATEGORIES.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  selectedCategory === category && styles.categoryChipTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {filteredTopics.map((topic, index) => (
          <Animated.View
            key={topic.id}
            entering={FadeInDown.duration(300).delay(index * 50)}
          >
            <TouchableOpacity
              style={styles.topicCard}
              onPress={() => handleTopicPress(topic)}
              activeOpacity={0.7}
            >
              <View style={styles.topicHeader}>
                <View style={styles.topicTitleContainer}>
                  <Text style={styles.topicName}>{topic.name}</Text>
                  <Text style={styles.topicCategory}>{topic.category}</Text>
                </View>
                {topic.isPremium && (
                  <View style={styles.premiumBadge}>
                    <Text style={styles.premiumBadgeText}>Premium</Text>
                  </View>
                )}
              </View>

              <Text style={styles.examplesLabel}>Examples:</Text>
              {topic.examples.slice(0, 3).map((example, idx) => (
                <TouchableOpacity
                  key={idx}
                  style={styles.exampleItem}
                  onPress={() => {
                    if (!topic.isPremium || userProfile.isPremium) {
                      handleExamplePress(example, topic.name);
                    }
                  }}
                  disabled={topic.isPremium && !userProfile.isPremium}
                >
                  <Text
                    style={[
                      styles.exampleText,
                      topic.isPremium && !userProfile.isPremium && styles.exampleTextDisabled,
                    ]}
                  >
                    {example}
                  </Text>
                  <Text style={styles.exampleArrow}>→</Text>
                </TouchableOpacity>
              ))}
            </TouchableOpacity>
          </Animated.View>
        ))}

        {filteredTopics.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No topics found in this category</Text>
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
  categoriesScroll: {
    maxHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  categoriesContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
  },
  categoryChipActive: {
    backgroundColor: '#6C5CE7',
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#636E72',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  scrollContent: {
    padding: 20,
  },
  topicCard: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  topicHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  topicTitleContainer: {
    flex: 1,
  },
  topicName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 4,
  },
  topicCategory: {
    fontSize: 12,
    color: '#636E72',
  },
  premiumBadge: {
    backgroundColor: '#FFD93D',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  premiumBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  examplesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#636E72',
    marginBottom: 8,
  },
  exampleItem: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exampleText: {
    fontSize: 16,
    color: '#2D3436',
    fontFamily: 'monospace',
  },
  exampleTextDisabled: {
    color: '#B2BEC3',
  },
  exampleArrow: {
    fontSize: 16,
    color: '#6C5CE7',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#636E72',
  },
});

export default TopicsScreen;
