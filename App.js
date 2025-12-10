// App.js
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

import LoginScreen from './screens/LoginScreen';
import TasksScreen from './screens/TasksScreen';
import TaskDetailsScreen from './screens/TaskDetailsScreen';
import ProfileScreen from './screens/ProfileScreen';

// ROOT STACK
const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 🟢 STACK POUR LES TÂCHES (Navbar reste affichée)
const TasksStack = createNativeStackNavigator();

function TasksStackNavigator({ userId }) {
  return (
    <TasksStack.Navigator screenOptions={{ headerShown: false }}>
      <TasksStack.Screen name="TasksList">
        {props => <TasksScreen {...props} userId={userId} />}
      </TasksStack.Screen>

      {/* 🔥 TaskDetails fait partie du même onglet → NAVBAR OK */}
      <TasksStack.Screen name="TaskDetails" component={TaskDetailsScreen} />
    </TasksStack.Navigator>
  );
}

// 🟣 NAVBAR EN BAS
function MainTabs({ userId }) {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4c3fd8',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ color }) => {
          let icon = route.name === 'Tasks' ? 'list' : 'person';
          return <Icon name={icon} size={22} color={color} />;
        },
      })}
    >
      {/* Onglet Tâches */}
      <Tab.Screen name="Tasks" options={{ title: "Tâches" }}>
        {props => <TasksStackNavigator {...props} userId={userId} />}
      </Tab.Screen>

      {/* Onglet Profil */}
      <Tab.Screen name="Profile" options={{ title: "Profil" }}>
        {props => <ProfileScreen {...props} userId={userId} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

// APP PRINCIPALE
export default function App() {
  const [user, setUser] = useState(null);

  const handleLogin = () => setUser({ id: 200, name: "Admin User" });

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {user === null ? (
          <RootStack.Screen name="Login">
            {props => <LoginScreen {...props} onLogin={handleLogin} />}
          </RootStack.Screen>
        ) : (
          <RootStack.Screen name="MainApp">
            {props => <MainTabs {...props} userId={user.id} />}
          </RootStack.Screen>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
