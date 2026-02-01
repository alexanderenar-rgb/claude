import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Activity, RelationshipType, SwipeResult, User } from '../types';
import { activities, getRandomActivities } from '../data/activities';

interface AppState {
  // User state
  currentUser: User | null;
  partner: User | null;
  relationshipType: RelationshipType | null;

  // Session state
  roomCode: string | null;
  isHost: boolean;
  sessionActivities: Activity[];

  // Swipe state
  currentSwipes: SwipeResult[];
  partnerSwipes: SwipeResult[];
  swipingComplete: boolean;
  partnerSwipingComplete: boolean;

  // Results
  matches: Activity[];
  recommendations: Activity[];
}

interface AppContextType extends AppState {
  // Actions
  setCurrentUser: (user: User) => void;
  setPartner: (user: User) => void;
  setRelationshipType: (type: RelationshipType) => void;
  createRoom: () => string;
  joinRoom: (code: string) => boolean;
  startSession: () => void;
  recordSwipe: (activityId: string, liked: boolean) => void;
  simulatePartnerSwipes: () => void;
  finishSwiping: () => void;
  calculateMatches: () => void;
  resetSession: () => void;
  resetAll: () => void;
}

const initialState: AppState = {
  currentUser: null,
  partner: null,
  relationshipType: null,
  roomCode: null,
  isHost: false,
  sessionActivities: [],
  currentSwipes: [],
  partnerSwipes: [],
  swipingComplete: false,
  partnerSwipingComplete: false,
  matches: [],
  recommendations: [],
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(initialState);

  const setCurrentUser = (user: User) => {
    setState(prev => ({ ...prev, currentUser: user }));
  };

  const setPartner = (user: User) => {
    setState(prev => ({ ...prev, partner: user }));
  };

  const setRelationshipType = (type: RelationshipType) => {
    setState(prev => ({ ...prev, relationshipType: type }));
  };

  const generateRoomCode = (): string => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  const createRoom = (): string => {
    const code = generateRoomCode();
    setState(prev => ({
      ...prev,
      roomCode: code,
      isHost: true,
    }));
    return code;
  };

  const joinRoom = (code: string): boolean => {
    // In a real app, this would validate against a backend
    // For now, we'll simulate successful join
    setState(prev => ({
      ...prev,
      roomCode: code.toUpperCase(),
      isHost: false,
      partner: { id: 'partner-1', name: 'Your Partner' },
    }));
    return true;
  };

  const startSession = () => {
    const sessionActivities = getRandomActivities(20);
    setState(prev => ({
      ...prev,
      sessionActivities,
      currentSwipes: [],
      partnerSwipes: [],
      swipingComplete: false,
      partnerSwipingComplete: false,
      matches: [],
      recommendations: [],
    }));
  };

  const recordSwipe = (activityId: string, liked: boolean) => {
    setState(prev => ({
      ...prev,
      currentSwipes: [...prev.currentSwipes, { activityId, liked }],
    }));
  };

  const simulatePartnerSwipes = () => {
    // Simulate partner swipes with some randomness but weighted toward matching
    const partnerSwipes = state.sessionActivities.map(activity => {
      const userSwipe = state.currentSwipes.find(s => s.activityId === activity.id);
      let liked: boolean;

      if (userSwipe?.liked) {
        // 70% chance partner also likes what user likes
        liked = Math.random() < 0.7;
      } else {
        // 30% chance partner likes what user didn't like
        liked = Math.random() < 0.3;
      }

      return { activityId: activity.id, liked };
    });

    setState(prev => ({
      ...prev,
      partnerSwipes,
      partnerSwipingComplete: true,
    }));
  };

  const finishSwiping = () => {
    setState(prev => ({ ...prev, swipingComplete: true }));
    // Simulate partner finishing shortly after
    setTimeout(() => {
      simulatePartnerSwipes();
    }, 1500);
  };

  const calculateMatches = () => {
    const matches: Activity[] = [];
    const likedButNotMatched: Activity[] = [];

    state.sessionActivities.forEach(activity => {
      const userSwipe = state.currentSwipes.find(s => s.activityId === activity.id);
      const partnerSwipe = state.partnerSwipes.find(s => s.activityId === activity.id);

      if (userSwipe?.liked && partnerSwipe?.liked) {
        matches.push(activity);
      } else if (userSwipe?.liked || partnerSwipe?.liked) {
        likedButNotMatched.push(activity);
      }
    });

    // Generate recommendations based on matched activity patterns
    const matchedCategories = matches.map(m => m.category);
    const matchedTags = matches.flatMap(m => m.tags);

    const recommendations = activities
      .filter(a => !state.sessionActivities.find(sa => sa.id === a.id))
      .filter(a =>
        matchedCategories.includes(a.category) ||
        a.tags.some(t => matchedTags.includes(t))
      )
      .slice(0, 5);

    setState(prev => ({ ...prev, matches, recommendations }));
  };

  const resetSession = () => {
    setState(prev => ({
      ...prev,
      sessionActivities: [],
      currentSwipes: [],
      partnerSwipes: [],
      swipingComplete: false,
      partnerSwipingComplete: false,
      matches: [],
      recommendations: [],
    }));
  };

  const resetAll = () => {
    setState(initialState);
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        setCurrentUser,
        setPartner,
        setRelationshipType,
        createRoom,
        joinRoom,
        startSession,
        recordSwipe,
        simulatePartnerSwipes,
        finishSwiping,
        calculateMatches,
        resetSession,
        resetAll,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
