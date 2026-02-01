import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../components/Button';

type RootStackParamList = {
  Welcome: undefined;
  Setup: undefined;
  JoinRoom: undefined;
  Lobby: undefined;
  Swipe: undefined;
  Waiting: undefined;
  Results: undefined;
};

type WelcomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Welcome'
>;

interface Props {
  navigation: WelcomeScreenNavigationProp;
}

export const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>💕</Text>
          <Text style={styles.logoText}>MatchDay</Text>
          <Text style={styles.tagline}>Find activities you'll both love</Text>
        </View>

        <View style={styles.featuresContainer}>
          <View style={styles.feature}>
            <Text style={styles.featureEmoji}>👫</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Connect</Text>
              <Text style={styles.featureDescription}>
                Pair with your partner, friend, or sibling
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Text style={styles.featureEmoji}>👆</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Swipe</Text>
              <Text style={styles.featureDescription}>
                Swipe right on activities you'd enjoy
              </Text>
            </View>
          </View>

          <View style={styles.feature}>
            <Text style={styles.featureEmoji}>✨</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Match</Text>
              <Text style={styles.featureDescription}>
                Discover what you both want to do!
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Create a Room"
            onPress={() => navigation.navigate('Setup')}
            variant="primary"
            size="large"
            style={styles.button}
          />
          <Button
            title="Join a Room"
            onPress={() => navigation.navigate('JoinRoom')}
            variant="outline"
            size="large"
            style={styles.button}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingBottom: 40,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoEmoji: {
    fontSize: 80,
    marginBottom: 10,
  },
  logoText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
  },
  featuresContainer: {
    gap: 24,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 16,
  },
  featureEmoji: {
    fontSize: 36,
    marginRight: 16,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#636e72',
    lineHeight: 20,
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    width: '100%',
  },
});
