import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';

type RootStackParamList = {
  Welcome: undefined;
  Setup: undefined;
  JoinRoom: undefined;
  Lobby: undefined;
  Swipe: undefined;
  Waiting: undefined;
  Results: undefined;
};

type WaitingScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Waiting'
>;

interface Props {
  navigation: WaitingScreenNavigationProp;
}

export const WaitingScreen: React.FC<Props> = ({ navigation }) => {
  const { partnerSwipingComplete, calculateMatches, partner } = useApp();
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    return () => pulse.stop();
  }, []);

  useEffect(() => {
    if (partnerSwipingComplete) {
      calculateMatches();
      setTimeout(() => {
        navigation.navigate('Results');
      }, 1000);
    }
  }, [partnerSwipingComplete]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.iconContainer,
            { transform: [{ scale: pulseAnim }] },
          ]}
        >
          <Text style={styles.icon}>⏳</Text>
        </Animated.View>

        <Text style={styles.title}>
          {partnerSwipingComplete ? 'Calculating matches...' : 'Waiting for ' + (partner?.name || 'partner') + '...'}
        </Text>
        <Text style={styles.subtitle}>
          {partnerSwipingComplete
            ? 'Just a moment while we find your perfect matches!'
            : 'They\'re still swiping through the activities'}
        </Text>

        <View style={styles.statusContainer}>
          <View style={styles.statusRow}>
            <View style={[styles.statusDot, styles.statusComplete]} />
            <Text style={styles.statusText}>You finished swiping</Text>
          </View>
          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusDot,
                partnerSwipingComplete
                  ? styles.statusComplete
                  : styles.statusPending,
              ]}
            />
            <Text style={styles.statusText}>
              {partner?.name || 'Partner'} {partnerSwipingComplete ? 'finished' : 'is swiping...'}
            </Text>
          </View>
        </View>

        <ActivityIndicator
          size="large"
          color="#FF6B6B"
          style={styles.loader}
        />

        <View style={styles.tipsContainer}>
          <Text style={styles.tipsTitle}>While you wait...</Text>
          <Text style={styles.tip}>💡 Think about what activities you're most excited for!</Text>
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
    paddingTop: 80,
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 30,
  },
  icon: {
    fontSize: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d3436',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#636e72',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
  },
  statusContainer: {
    width: '100%',
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 20,
    marginBottom: 30,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  statusComplete: {
    backgroundColor: '#4CAF50',
  },
  statusPending: {
    backgroundColor: '#FFC107',
  },
  statusText: {
    fontSize: 16,
    color: '#2d3436',
  },
  loader: {
    marginBottom: 40,
  },
  tipsContainer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingBottom: 40,
  },
  tipsTitle: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  tip: {
    fontSize: 15,
    color: '#636e72',
    textAlign: 'center',
  },
});
