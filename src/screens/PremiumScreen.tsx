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
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

type PremiumScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Premium'>;

interface Props {
  navigation: PremiumScreenNavigationProp;
}

const PremiumScreen: React.FC<Props> = ({ navigation }) => {
  const { userProfile, updateUserProfile } = useApp();

  const handleSubscribe = () => {
    // In production, integrate with in-app purchase APIs
    Alert.alert(
      'Subscription',
      'This would connect to the App Store / Play Store for subscription. For demo purposes, premium features will be unlocked.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Activate Demo',
          onPress: () => {
            updateUserProfile({
              isPremium: true,
              subscriptionExpiryDate: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
            });
            Alert.alert('Success', 'Premium activated!', [
              { text: 'OK', onPress: () => navigation.goBack() },
            ]);
          },
        },
      ]
    );
  };

  const handleRestore = () => {
    Alert.alert('Restore Purchase', 'This would restore previous purchases from the store.');
  };

  const features = [
    {
      icon: '∞',
      title: 'Unlimited Solving',
      description: 'Solve unlimited problems every month',
      free: '50/month',
      premium: 'Unlimited',
    },
    {
      icon: '📚',
      title: 'Advanced Topics',
      description: 'Access calculus, matrices, and more',
      free: 'Basic only',
      premium: 'All topics',
    },
    {
      icon: '💡',
      title: 'Detailed Explanations',
      description: 'In-depth step-by-step breakdowns',
      free: 'Basic',
      premium: 'Detailed',
    },
    {
      icon: '🎯',
      title: 'Practice Generator',
      description: 'Generate similar practice problems',
      free: '✗',
      premium: '✓',
    },
    {
      icon: '📊',
      title: 'Export Solutions',
      description: 'Save and share detailed solutions',
      free: '✗',
      premium: '✓',
    },
    {
      icon: '🚀',
      title: 'Priority Support',
      description: 'Get help faster when you need it',
      free: '✗',
      premium: '✓',
    },
  ];

  if (userProfile.isPremium) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Premium</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Animated.View entering={FadeInUp.duration(500)} style={styles.activeCard}>
            <Text style={styles.activeIcon}>✨</Text>
            <Text style={styles.activeTitle}>Premium Active</Text>
            <Text style={styles.activeSubtitle}>
              Enjoy all premium features!
            </Text>
            <View style={styles.activeBenefits}>
              <Text style={styles.benefitItem}>✓ Unlimited solving</Text>
              <Text style={styles.benefitItem}>✓ All topics unlocked</Text>
              <Text style={styles.benefitItem}>✓ Practice generator</Text>
              <Text style={styles.benefitItem}>✓ Detailed explanations</Text>
            </View>
          </Animated.View>

          <TouchableOpacity
            style={styles.manageButton}
            onPress={() => Alert.alert('Manage', 'Manage subscription in App Store/Play Store')}
          >
            <Text style={styles.manageButtonText}>Manage Subscription</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upgrade to Premium</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Animated.View entering={FadeInUp.duration(500)} style={styles.heroSection}>
          <Text style={styles.heroIcon}>🚀</Text>
          <Text style={styles.heroTitle}>Unlock Your Full Potential</Text>
          <Text style={styles.heroSubtitle}>
            Get unlimited access to all math topics and advanced features
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(500)} style={styles.pricingCard}>
          <View style={styles.pricingHeader}>
            <Text style={styles.pricingTitle}>Premium</Text>
            <View style={styles.popularBadge}>
              <Text style={styles.popularText}>MOST POPULAR</Text>
            </View>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.currency}>$</Text>
            <Text style={styles.price}>4.99</Text>
            <Text style={styles.period}>/month</Text>
          </View>
          <Text style={styles.trialText}>7-day free trial included</Text>
        </Animated.View>

        <View style={styles.featuresSection}>
          <Text style={styles.featuresTitle}>What's Included</Text>

          {features.map((feature, index) => (
            <Animated.View
              key={index}
              entering={FadeInDown.duration(300).delay(index * 80)}
              style={styles.featureCard}
            >
              <Text style={styles.featureIcon}>{feature.icon}</Text>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
                <View style={styles.featureComparison}>
                  <Text style={styles.freeLabel}>Free: {feature.free}</Text>
                  <Text style={styles.premiumLabel}>Premium: {feature.premium}</Text>
                </View>
              </View>
            </Animated.View>
          ))}
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.subscribeButton} onPress={handleSubscribe}>
            <Text style={styles.subscribeButtonText}>Start Free Trial</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.restoreButton} onPress={handleRestore}>
            <Text style={styles.restoreButtonText}>Restore Purchase</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.disclaimer}>
          Auto-renewable subscription. Cancel anytime from your account settings.
          Terms and privacy policy apply.
        </Text>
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
  scrollContent: {
    padding: 20,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  heroIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#636E72',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  pricingCard: {
    backgroundColor: '#6C5CE7',
    padding: 24,
    borderRadius: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  pricingHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  pricingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  popularBadge: {
    backgroundColor: '#FFD93D',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#2D3436',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  currency: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  price: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  period: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginTop: 24,
  },
  trialText: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  featuresSection: {
    marginBottom: 24,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2D3436',
    marginBottom: 16,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  featureIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D3436',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#636E72',
    marginBottom: 8,
  },
  featureComparison: {
    flexDirection: 'row',
    gap: 12,
  },
  freeLabel: {
    fontSize: 12,
    color: '#B2BEC3',
  },
  premiumLabel: {
    fontSize: 12,
    color: '#6C5CE7',
    fontWeight: '600',
  },
  actionButtons: {
    marginBottom: 16,
  },
  subscribeButton: {
    backgroundColor: '#6C5CE7',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 4,
    shadowColor: '#6C5CE7',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  subscribeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  restoreButton: {
    padding: 12,
    alignItems: 'center',
  },
  restoreButtonText: {
    fontSize: 14,
    color: '#6C5CE7',
    fontWeight: '600',
  },
  disclaimer: {
    fontSize: 11,
    color: '#B2BEC3',
    textAlign: 'center',
    lineHeight: 16,
  },
  activeCard: {
    backgroundColor: '#6C5CE7',
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
  },
  activeIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  activeTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  activeSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 24,
  },
  activeBenefits: {
    alignSelf: 'stretch',
  },
  benefitItem: {
    fontSize: 16,
    color: '#FFFFFF',
    marginVertical: 6,
  },
  manageButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#6C5CE7',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  manageButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6C5CE7',
  },
});

export default PremiumScreen;
