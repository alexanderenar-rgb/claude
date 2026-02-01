import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SwipeCard } from '../components/SwipeCard';
import { useApp } from '../context/AppContext';
import * as Haptics from 'expo-haptics';

const SCREEN_WIDTH = Dimensions.get('window').width;

type RootStackParamList = {
  Welcome: undefined;
  Setup: undefined;
  JoinRoom: undefined;
  Lobby: undefined;
  Swipe: undefined;
  Waiting: undefined;
  Results: undefined;
};

type SwipeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Swipe'
>;

interface Props {
  navigation: SwipeScreenNavigationProp;
}

export const SwipeScreen: React.FC<Props> = ({ navigation }) => {
  const { sessionActivities, recordSwipe, finishSwiping, currentSwipes } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentActivity = sessionActivities[currentIndex];
  const nextActivity = sessionActivities[currentIndex + 1];
  const progress = ((currentIndex) / sessionActivities.length) * 100;

  useEffect(() => {
    if (currentIndex >= sessionActivities.length && sessionActivities.length > 0) {
      finishSwiping();
      navigation.navigate('Waiting');
    }
  }, [currentIndex, sessionActivities.length]);

  const handleSwipeLeft = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    recordSwipe(currentActivity.id, false);
    setCurrentIndex(prev => prev + 1);
  };

  const handleSwipeRight = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    recordSwipe(currentActivity.id, true);
    setCurrentIndex(prev => prev + 1);
  };

  if (!currentActivity) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading activities...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {currentIndex + 1} of {sessionActivities.length}
          </Text>
        </View>
      </View>

      <View style={styles.cardsContainer}>
        {nextActivity && (
          <SwipeCard
            key={nextActivity.id}
            activity={nextActivity}
            onSwipeLeft={() => {}}
            onSwipeRight={() => {}}
            isFirst={false}
          />
        )}
        <SwipeCard
          key={currentActivity.id}
          activity={currentActivity}
          onSwipeLeft={handleSwipeLeft}
          onSwipeRight={handleSwipeRight}
          isFirst={true}
        />
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.nopeButton]}
          onPress={handleSwipeLeft}
          activeOpacity={0.8}
        >
          <Text style={styles.nopeIcon}>✕</Text>
          <Text style={styles.actionLabel}>Nope</Text>
        </TouchableOpacity>

        <View style={styles.swipeHint}>
          <Text style={styles.hintText}>← Swipe →</Text>
        </View>

        <TouchableOpacity
          style={[styles.actionButton, styles.likeButton]}
          onPress={handleSwipeRight}
          activeOpacity={0.8}
        >
          <Text style={styles.likeIcon}>♥</Text>
          <Text style={styles.actionLabel}>Yes!</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B6B',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  cardsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 40,
  },
  actionButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  nopeButton: {
    backgroundColor: '#fff',
    borderWidth: 3,
    borderColor: '#FF6B6B',
  },
  likeButton: {
    backgroundColor: '#4ECDC4',
  },
  nopeIcon: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  likeIcon: {
    fontSize: 28,
    color: '#fff',
  },
  actionLabel: {
    fontSize: 10,
    marginTop: 2,
    color: '#666',
    fontWeight: '600',
  },
  swipeHint: {
    alignItems: 'center',
  },
  hintText: {
    fontSize: 14,
    color: '#bbb',
    fontWeight: '500',
  },
});
