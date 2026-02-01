import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  Share,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../components/Button';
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

type LobbyScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Lobby'
>;

interface Props {
  navigation: LobbyScreenNavigationProp;
}

export const LobbyScreen: React.FC<Props> = ({ navigation }) => {
  const { roomCode, isHost, currentUser, partner, relationshipType, startSession, setPartner } = useApp();
  const [isWaiting, setIsWaiting] = useState(true);

  useEffect(() => {
    // Simulate partner joining after a delay for demo purposes
    if (isHost && !partner) {
      const timer = setTimeout(() => {
        setPartner({ id: 'partner-1', name: 'Partner' });
        setIsWaiting(false);
      }, 2000);
      return () => clearTimeout(timer);
    } else if (partner) {
      setIsWaiting(false);
    }
  }, [isHost, partner]);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join me on MatchDay! Use room code: ${roomCode}`,
      });
    } catch (error) {
      console.error(error);
    }
  };

  const handleStart = () => {
    startSession();
    navigation.navigate('Swipe');
  };

  const getRelationshipLabel = () => {
    const labels: Record<string, string> = {
      couple: 'Partner',
      friends: 'Friend',
      siblings: 'Sibling',
      family: 'Family member',
    };
    return labels[relationshipType || ''] || 'Partner';
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Your Room</Text>
          <Text style={styles.subtitle}>
            Share the code below to invite your {getRelationshipLabel().toLowerCase()}
          </Text>
        </View>

        <View style={styles.codeContainer}>
          <Text style={styles.codeLabel}>Room Code</Text>
          <TouchableOpacity onPress={handleShare} activeOpacity={0.8}>
            <View style={styles.codeBox}>
              <Text style={styles.code}>{roomCode}</Text>
            </View>
          </TouchableOpacity>
          <Text style={styles.tapHint}>Tap to share</Text>
        </View>

        <View style={styles.participantsSection}>
          <Text style={styles.sectionTitle}>Participants</Text>

          <View style={styles.participantCard}>
            <View style={styles.participantAvatar}>
              <Text style={styles.avatarEmoji}>😊</Text>
            </View>
            <View style={styles.participantInfo}>
              <Text style={styles.participantName}>{currentUser?.name}</Text>
              <Text style={styles.participantStatus}>You {isHost ? '(Host)' : ''}</Text>
            </View>
            <View style={[styles.statusBadge, styles.statusReady]}>
              <Text style={styles.statusText}>Ready</Text>
            </View>
          </View>

          <View style={styles.participantCard}>
            <View style={[styles.participantAvatar, !partner && styles.avatarWaiting]}>
              <Text style={styles.avatarEmoji}>{partner ? '😄' : '⏳'}</Text>
            </View>
            <View style={styles.participantInfo}>
              <Text style={styles.participantName}>
                {partner ? partner.name : `Waiting for ${getRelationshipLabel()}...`}
              </Text>
              <Text style={styles.participantStatus}>
                {partner ? getRelationshipLabel() : 'Not joined yet'}
              </Text>
            </View>
            {partner ? (
              <View style={[styles.statusBadge, styles.statusReady]}>
                <Text style={styles.statusText}>Ready</Text>
              </View>
            ) : (
              <ActivityIndicator size="small" color="#FF6B6B" />
            )}
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title={isWaiting ? 'Waiting for partner...' : "Let's Start!"}
            onPress={handleStart}
            variant="primary"
            size="large"
            disabled={isWaiting}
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
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 30,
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
    lineHeight: 22,
  },
  codeContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  codeLabel: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  codeBox: {
    backgroundColor: '#f8f9fa',
    paddingVertical: 20,
    paddingHorizontal: 40,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#FF6B6B',
    borderStyle: 'dashed',
  },
  code: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF6B6B',
    letterSpacing: 8,
  },
  tapHint: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  participantsSection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 16,
  },
  participantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  participantAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarWaiting: {
    backgroundColor: '#f1f3f4',
  },
  avatarEmoji: {
    fontSize: 28,
  },
  participantInfo: {
    flex: 1,
  },
  participantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 2,
  },
  participantStatus: {
    fontSize: 13,
    color: '#999',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusReady: {
    backgroundColor: '#e8f5e9',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
  },
  buttonContainer: {
    marginTop: 'auto',
  },
  button: {
    width: '100%',
  },
});
