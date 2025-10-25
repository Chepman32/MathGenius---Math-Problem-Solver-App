import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MathProblem, UserProfile } from '../types';

interface AppContextType {
  userProfile: UserProfile;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  recentProblems: MathProblem[];
  addProblem: (problem: MathProblem) => void;
  clearHistory: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER_PROFILE: '@mathgenius_user_profile',
  RECENT_PROBLEMS: '@mathgenius_recent_problems',
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    isPremium: false,
    problemsSolvedThisMonth: 0,
  });
  const [recentProblems, setRecentProblems] = useState<MathProblem[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const profileData = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      const problemsData = await AsyncStorage.getItem(STORAGE_KEYS.RECENT_PROBLEMS);

      if (profileData) {
        setUserProfile(JSON.parse(profileData));
      }
      if (problemsData) {
        setRecentProblems(JSON.parse(problemsData));
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const updateUserProfile = async (profile: Partial<UserProfile>) => {
    const newProfile = { ...userProfile, ...profile };
    setUserProfile(newProfile);
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(newProfile));
    } catch (error) {
      console.error('Error saving user profile:', error);
    }
  };

  const addProblem = async (problem: MathProblem) => {
    const newProblems = [problem, ...recentProblems].slice(0, 50);
    setRecentProblems(newProblems);

    // Increment solved count
    const newCount = userProfile.problemsSolvedThisMonth + 1;
    updateUserProfile({ problemsSolvedThisMonth: newCount });

    try {
      await AsyncStorage.setItem(STORAGE_KEYS.RECENT_PROBLEMS, JSON.stringify(newProblems));
    } catch (error) {
      console.error('Error saving problem:', error);
    }
  };

  const clearHistory = async () => {
    setRecentProblems([]);
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.RECENT_PROBLEMS);
    } catch (error) {
      console.error('Error clearing history:', error);
    }
  };

  return (
    <AppContext.Provider
      value={{
        userProfile,
        updateUserProfile,
        recentProblems,
        addProblem,
        clearHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
