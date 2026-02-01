import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Button } from '../components/Button';
import { useApp } from '../context/AppContext';
import { RelationshipType } from '../types';

type RootStackParamList = {
  Welcome: undefined;
  Setup: undefined;
  JoinRoom: undefined;
  Lobby: undefined;
  Swipe: undefined;
  Waiting: undefined;
  Results: undefined;
};

type SetupScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Setup'
>;

interface Props {
  navigation: SetupScreenNavigationProp;
}

const relationshipOptions: { type: RelationshipType; emoji: string; label: string }[] = [
  { type: 'couple', emoji: '💑', label: 'Couple' },
  { type: 'friends', emoji: '👯', label: 'Friends' },
  { type: 'siblings', emoji: '👫', label: 'Siblings' },
  { type: 'family', emoji: '👨‍👩‍👧', label: 'Family' },
];

export const SetupScreen: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState('');
  const [selectedType, setSelectedType] = useState<RelationshipType | null>(null);
  const { setCurrentUser, setRelationshipType, createRoom } = useApp();

  const handleContinue = () => {
    if (name.trim() && selectedType) {
      setCurrentUser({ id: Date.now().toString(), name: name.trim() });
      setRelationshipType(selectedType);
      createRoom();
      navigation.navigate('Lobby');
    }
  };

  const isValid = name.trim().length > 0 && selectedType !== null;

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>Create Your Room</Text>
            <Text style={styles.subtitle}>
              Set up a room and invite your partner to join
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
            <Text style={styles.label}>Who are you matching with?</Text>
            <View style={styles.optionsGrid}>
              {relationshipOptions.map((option) => (
                <TouchableOpacity
                  key={option.type}
                  style={[
                    styles.optionCard,
                    selectedType === option.type && styles.optionCardSelected,
                  ]}
                  onPress={() => setSelectedType(option.type)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.optionEmoji}>{option.emoji}</Text>
                  <Text
                    style={[
                      styles.optionLabel,
                      selectedType === option.type && styles.optionLabelSelected,
                    ]}
                  >
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="Create Room"
              onPress={handleContinue}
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
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionCard: {
    width: '47%',
    backgroundColor: '#f8f9fa',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#f8f9fa',
  },
  optionCardSelected: {
    borderColor: '#FF6B6B',
    backgroundColor: '#fff0f0',
  },
  optionEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#636e72',
  },
  optionLabelSelected: {
    color: '#FF6B6B',
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 'auto',
  },
  button: {
    width: '100%',
  },
});
