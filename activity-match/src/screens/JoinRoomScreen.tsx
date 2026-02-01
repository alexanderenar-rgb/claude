import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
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

type JoinRoomScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'JoinRoom'
>;

interface Props {
  navigation: JoinRoomScreenNavigationProp;
}

export const JoinRoomScreen: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const { setCurrentUser, joinRoom } = useApp();

  const handleJoin = () => {
    if (name.trim() && roomCode.trim().length === 6) {
      setCurrentUser({ id: Date.now().toString(), name: name.trim() });
      const success = joinRoom(roomCode.trim());
      if (success) {
        navigation.navigate('Lobby');
      }
    }
  };

  const isValid = name.trim().length > 0 && roomCode.trim().length === 6;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Join a Room</Text>
            <Text style={styles.subtitle}>
              Enter the room code shared by your partner
            </Text>
          </View>

          <View style={styles.formSection}>
            <Text style={styles.label}>Your Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              placeholderTextColor="#999"
              autoCapitalize="words"
              autoCorrect={false}
            />
          </View>

          <View style={styles.formSection}>
            <Text style={styles.label}>Room Code</Text>
            <TextInput
              style={[styles.input, styles.codeInput]}
              value={roomCode}
              onChangeText={(text) => setRoomCode(text.toUpperCase())}
              placeholder="XXXXXX"
              placeholderTextColor="#999"
              autoCapitalize="characters"
              autoCorrect={false}
              maxLength={6}
            />
            <Text style={styles.hint}>
              Ask the room creator for the 6-character code
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="Join Room"
              onPress={handleJoin}
              variant="primary"
              size="large"
              disabled={!isValid}
              style={styles.button}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingTop: 40,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 40,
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
  formSection: {
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#2d3436',
    borderWidth: 2,
    borderColor: '#f8f9fa',
  },
  codeInput: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 8,
  },
  hint: {
    fontSize: 13,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 'auto',
  },
  button: {
    width: '100%',
  },
});
