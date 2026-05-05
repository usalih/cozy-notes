import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { initializeStorage } from './src/utils/storage';

// Screens
import NotesListScreen from './src/screens/NotesListScreen';
import CreateNoteScreen from './src/screens/CreateNoteScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Notes Stack Navigator
function NotesStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#F5F5F0',
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 0,
        },
        headerTintColor: '#3D3D3D',
        headerTitleStyle: {
          fontWeight: '600',
          fontSize: 18,
          color: '#3D3D3D',
        },
        cardStyle: { backgroundColor: '#F5F5F0' },
      }}
    >
      <Stack.Screen
        name="NotesList"
        component={NotesListScreen}
        options={{
          title: 'Cozy Notes',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="NoteDetail"
        component={NoteDetailScreen}
        options={{
          title: 'Note',
          headerShown: true,
        }}
      />
      <Stack.Screen
        name="CreateNote"
        component={CreateNoteScreen}
        options={{
          title: 'New Note',
          headerShown: true,
        }}
      />
    </Stack.Navigator>
  );
}

// Top-level navigator
function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#8B7355',
        tabBarInactiveTintColor: '#A5A5A5',
        tabBarStyle: {
          backgroundColor: '#F5F5F0',
          borderTopColor: '#E8E8E8',
          borderTopWidth: 1,
          paddingBottom: 5,
          paddingTop: 5,
          height: 80,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 5,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'notebook';
          } else if (route.name === 'Settings') {
            iconName = 'cog';
          }

          return <MaterialCommunityIcons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={NotesStackNavigator}
        options={{
          tabBarLabel: 'Notes',
          unmountOnBlur: false,
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          tabBarLabel: 'Settings',
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  useEffect(() => {
    initializeStorage();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
