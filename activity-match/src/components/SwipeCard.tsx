import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
} from 'react-native';
import { Activity } from '../types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.25;
const SWIPE_OUT_DURATION = 250;

interface SwipeCardProps {
  activity: Activity;
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  isFirst: boolean;
}

const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    food: '#FF6B6B',
    outdoors: '#4ECDC4',
    entertainment: '#9B59B6',
    creative: '#F39C12',
    relaxation: '#3498DB',
    adventure: '#E74C3C',
    learning: '#1ABC9C',
    fitness: '#2ECC71',
    social: '#E91E63',
    home: '#795548',
  };
  return colors[category] || '#666';
};

const getDurationLabel = (duration: string): string => {
  const labels: Record<string, string> = {
    short: '< 1 hour',
    medium: '1-3 hours',
    long: '3+ hours',
  };
  return labels[duration] || duration;
};

const getCostLabel = (cost: string): string => {
  const labels: Record<string, string> = {
    free: 'Free',
    cheap: '$',
    moderate: '$$',
    expensive: '$$$',
  };
  return labels[cost] || cost;
};

export const SwipeCard: React.FC<SwipeCardProps> = ({
  activity,
  onSwipeLeft,
  onSwipeRight,
  isFirst,
}) => {
  const position = React.useRef(new Animated.ValueXY()).current;
  const rotateAnim = React.useRef(new Animated.Value(0)).current;

  const rotate = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: ['-10deg', '0deg', '10deg'],
    extrapolate: 'clamp',
  });

  const likeOpacity = position.x.interpolate({
    inputRange: [0, SCREEN_WIDTH / 4],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const nopeOpacity = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 4, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const nextCardScale = position.x.interpolate({
    inputRange: [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
    outputRange: [1, 0.95, 1],
    extrapolate: 'clamp',
  });

  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => isFirst,
      onPanResponderMove: (_, gesture) => {
        position.setValue({ x: gesture.dx, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > SWIPE_THRESHOLD) {
          forceSwipe('right');
        } else if (gesture.dx < -SWIPE_THRESHOLD) {
          forceSwipe('left');
        } else {
          resetPosition();
        }
      },
    })
  ).current;

  const forceSwipe = (direction: 'left' | 'right') => {
    const x = direction === 'right' ? SCREEN_WIDTH + 100 : -SCREEN_WIDTH - 100;
    Animated.timing(position, {
      toValue: { x, y: 0 },
      duration: SWIPE_OUT_DURATION,
      useNativeDriver: false,
    }).start(() => {
      if (direction === 'right') {
        onSwipeRight();
      } else {
        onSwipeLeft();
      }
      position.setValue({ x: 0, y: 0 });
    });
  };

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
    }).start();
  };

  const cardStyle = {
    transform: [
      { translateX: position.x },
      { translateY: position.y },
      { rotate: isFirst ? rotate : '0deg' },
    ],
  };

  const categoryColor = getCategoryColor(activity.category);

  return (
    <Animated.View
      style={[styles.card, cardStyle, !isFirst && styles.cardBehind]}
      {...(isFirst ? panResponder.panHandlers : {})}
    >
      <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
        <Text style={styles.categoryText}>
          {activity.category.charAt(0).toUpperCase() + activity.category.slice(1)}
        </Text>
      </View>

      <Animated.View style={[styles.likeStamp, { opacity: likeOpacity }]}>
        <Text style={styles.likeText}>YES!</Text>
      </Animated.View>

      <Animated.View style={[styles.nopeStamp, { opacity: nopeOpacity }]}>
        <Text style={styles.nopeText}>NOPE</Text>
      </Animated.View>

      <View style={styles.emojiContainer}>
        <Text style={styles.emoji}>{activity.emoji}</Text>
      </View>

      <Text style={styles.title}>{activity.title}</Text>
      <Text style={styles.description}>{activity.description}</Text>

      <View style={styles.tagsContainer}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>⏱ {getDurationLabel(activity.duration)}</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>💰 {getCostLabel(activity.cost)}</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>
            {activity.indoor ? '🏠 Indoor' : '🌳 Outdoor'}
          </Text>
        </View>
      </View>

      <View style={styles.energyContainer}>
        <Text style={styles.energyLabel}>Energy Level:</Text>
        <View style={styles.energyBar}>
          <View
            style={[
              styles.energyFill,
              {
                width:
                  activity.energy === 'low'
                    ? '33%'
                    : activity.energy === 'medium'
                    ? '66%'
                    : '100%',
                backgroundColor:
                  activity.energy === 'low'
                    ? '#4ECDC4'
                    : activity.energy === 'medium'
                    ? '#F39C12'
                    : '#E74C3C',
              },
            ]}
          />
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    width: SCREEN_WIDTH - 40,
    height: 480,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    alignItems: 'center',
  },
  cardBehind: {
    top: 10,
    transform: [{ scale: 0.95 }],
  },
  categoryBadge: {
    position: 'absolute',
    top: 15,
    right: 15,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  likeStamp: {
    position: 'absolute',
    top: 50,
    left: 20,
    borderWidth: 4,
    borderColor: '#4ECDC4',
    borderRadius: 8,
    padding: 10,
    transform: [{ rotate: '-20deg' }],
  },
  likeText: {
    color: '#4ECDC4',
    fontSize: 32,
    fontWeight: 'bold',
  },
  nopeStamp: {
    position: 'absolute',
    top: 50,
    right: 20,
    borderWidth: 4,
    borderColor: '#FF6B6B',
    borderRadius: 8,
    padding: 10,
    transform: [{ rotate: '20deg' }],
  },
  nopeText: {
    color: '#FF6B6B',
    fontSize: 32,
    fontWeight: 'bold',
  },
  emojiContainer: {
    marginTop: 40,
    marginBottom: 20,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 64,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2d3436',
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#636e72',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 15,
  },
  tag: {
    backgroundColor: '#f1f3f4',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  tagText: {
    fontSize: 13,
    color: '#5f6368',
  },
  energyContainer: {
    width: '100%',
    marginTop: 10,
  },
  energyLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  energyBar: {
    height: 6,
    backgroundColor: '#f1f3f4',
    borderRadius: 3,
    overflow: 'hidden',
  },
  energyFill: {
    height: '100%',
    borderRadius: 3,
  },
});
