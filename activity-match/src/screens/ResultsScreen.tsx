import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import { Activity } from '../types';

type RootStackParamList = {
  Welcome: undefined;
  Setup: undefined;
  JoinRoom: undefined;
  Lobby: undefined;
  Swipe: undefined;
  Waiting: undefined;
  Results: undefined;
};

type ResultsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Results'
>;

interface Props {
  navigation: ResultsScreenNavigationProp;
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

const ActivityCard: React.FC<{ activity: Activity; isMatch?: boolean }> = ({
  activity,
  isMatch = false,
}) => (
  <View style={[styles.activityCard, isMatch && styles.matchCard]}>
    <View style={styles.activityEmoji}>
      <Text style={styles.emojiText}>{activity.emoji}</Text>
    </View>
    <View style={styles.activityInfo}>
      <Text style={styles.activityTitle}>{activity.title}</Text>
      <Text style={styles.activityDescription} numberOfLines={2}>
        {activity.description}
      </Text>
      <View style={styles.activityTags}>
        <View
          style={[
            styles.categoryTag,
            { backgroundColor: getCategoryColor(activity.category) + '20' },
          ]}
        >
          <Text
            style={[
              styles.categoryTagText,
              { color: getCategoryColor(activity.category) },
            ]}
          >
            {activity.category}
          </Text>
        </View>
      </View>
    </View>
    {isMatch && (
      <View style={styles.matchBadge}>
        <Text style={styles.matchBadgeText}>💕</Text>
      </View>
    )}
  </View>
);

export const ResultsScreen: React.FC<Props> = ({ navigation }) => {
  const { matches, recommendations, resetSession, resetAll, partner } = useApp();

  const handlePlayAgain = () => {
    resetSession();
    navigation.navigate('Lobby');
  };

  const handleNewRoom = () => {
    resetAll();
    navigation.navigate('Welcome');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.celebrationEmoji}>🎉</Text>
          <Text style={styles.title}>Your Matches!</Text>
          <Text style={styles.subtitle}>
            You and {partner?.name || 'your partner'} matched on {matches.length} activities
          </Text>
        </View>

        {matches.length > 0 ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Perfect Matches</Text>
              <Text style={styles.sectionSubtitle}>
                You both swiped yes on these!
              </Text>
            </View>
            {matches.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} isMatch />
            ))}
          </View>
        ) : (
          <View style={styles.noMatchesContainer}>
            <Text style={styles.noMatchesEmoji}>😅</Text>
            <Text style={styles.noMatchesText}>
              No exact matches this time, but don't worry!
            </Text>
            <Text style={styles.noMatchesSubtext}>
              Try again with different activities or check out our recommendations below.
            </Text>
          </View>
        )}

        {recommendations.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>You Might Also Like</Text>
              <Text style={styles.sectionSubtitle}>
                Based on what you both enjoyed
              </Text>
            </View>
            {recommendations.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </View>
        )}

        <View style={styles.statsSection}>
          <Text style={styles.statsTitle}>Session Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{matches.length}</Text>
              <Text style={styles.statLabel}>Matches</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>
                {Math.round((matches.length / 20) * 100)}%
              </Text>
              <Text style={styles.statLabel}>Match Rate</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Play Again"
            onPress={handlePlayAgain}
            variant="primary"
            size="large"
            style={styles.button}
          />
          <Button
            title="New Room"
            onPress={handleNewRoom}
            variant="outline"
            size="large"
            style={styles.button}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  celebrationEmoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2d3436',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#636e72',
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2d3436',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
  },
  matchCard: {
    backgroundColor: '#fff0f0',
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  activityEmoji: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  emojiText: {
    fontSize: 26,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 4,
  },
  activityDescription: {
    fontSize: 13,
    color: '#636e72',
    lineHeight: 18,
    marginBottom: 8,
  },
  activityTags: {
    flexDirection: 'row',
  },
  categoryTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryTagText: {
    fontSize: 11,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  matchBadge: {
    marginLeft: 8,
  },
  matchBadgeText: {
    fontSize: 24,
  },
  noMatchesContainer: {
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    marginBottom: 30,
  },
  noMatchesEmoji: {
    fontSize: 50,
    marginBottom: 16,
  },
  noMatchesText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3436',
    textAlign: 'center',
    marginBottom: 8,
  },
  noMatchesSubtext: {
    fontSize: 14,
    color: '#636e72',
    textAlign: 'center',
    lineHeight: 20,
  },
  statsSection: {
    marginBottom: 30,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#636e72',
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    width: '100%',
  },
});
