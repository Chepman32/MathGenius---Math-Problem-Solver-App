import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

import SplashScreen from '../screens/SplashScreen';
import MainScreen from '../screens/MainScreen';
import SolutionScreen from '../screens/SolutionScreen';
import TopicsScreen from '../screens/TopicsScreen';
import HistoryScreen from '../screens/HistoryScreen';
import CameraScreen from '../screens/CameraScreen';
import PremiumScreen from '../screens/PremiumScreen';

const Stack = createStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Main" component={MainScreen} />
        <Stack.Screen name="Solution" component={SolutionScreen} />
        <Stack.Screen name="Topics" component={TopicsScreen} />
        <Stack.Screen name="History" component={HistoryScreen} />
        <Stack.Screen name="Camera" component={CameraScreen} />
        <Stack.Screen name="Premium" component={PremiumScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
