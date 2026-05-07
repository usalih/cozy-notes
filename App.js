import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { initializeStorage } from './src/utils/storage';

import NotesListScreen from './src/screens/NotesListScreen';
import CreateNoteScreen from './src/screens/CreateNoteScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function NotesStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#fff' }, headerTintColor: '#333' }}>
      <Stack.Screen name="NotesList" component={NotesListScreen} options={{ title: 'Cozy Notes' }} />
      <Stack.Screen name="NoteDetail" component={NoteDetailScreen} options={{ title: 'Note' }} />
      <Stack.Screen name="CreateNote" component={CreateNoteScreen} options={{ title: 'New Note' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  useEffect(() => {
    initializeStorage();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#333', tabBarInactiveTintColor: '#999' }}>
          <Tab.Screen name="Home" component={NotesStackNavigator} options={{ tabBarLabel: 'Notes' }} />
          <Tab.Screen name="Settings" component={SettingsScreen} options={{ tabBarLabel: 'Settings' }} />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
