import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AppProvider } from './src/context/AppContext';
import {
  WelcomeScreen,
  SetupScreen,
  JoinRoomScreen,
  LobbyScreen,
  SwipeScreen,
  WaitingScreen,
  ResultsScreen,
} from './src/screens';

export type RootStackParamList = {
  Welcome: undefined;
  Setup: undefined;
  JoinRoom: undefined;
  Lobby: undefined;
  Swipe: undefined;
  Waiting: undefined;
  Results: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Stack.Navigator
            initialRouteName="Welcome"
            screenOptions={{
              headerShown: false,
              animation: 'slide_from_right',
              contentStyle: { backgroundColor: '#fff' },
            }}
          >
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen
              name="Setup"
              component={SetupScreen}
              options={{
                headerShown: true,
                headerTitle: '',
                headerBackTitle: 'Back',
                headerTintColor: '#FF6B6B',
                headerShadowVisible: false,
              }}
            />
            <Stack.Screen
              name="JoinRoom"
              component={JoinRoomScreen}
              options={{
                headerShown: true,
                headerTitle: '',
                headerBackTitle: 'Back',
                headerTintColor: '#FF6B6B',
                headerShadowVisible: false,
              }}
            />
            <Stack.Screen
              name="Lobby"
              component={LobbyScreen}
              options={{
                gestureEnabled: false,
              }}
            />
            <Stack.Screen
              name="Swipe"
              component={SwipeScreen}
              options={{
                gestureEnabled: false,
              }}
            />
            <Stack.Screen
              name="Waiting"
              component={WaitingScreen}
              options={{
                gestureEnabled: false,
              }}
            />
            <Stack.Screen
              name="Results"
              component={ResultsScreen}
              options={{
                gestureEnabled: false,
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </AppProvider>
    </GestureHandlerRootView>
  );
}
