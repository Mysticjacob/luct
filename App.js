import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { ThemeProvider } from './src/context/ThemeContext';
import { colors } from './src/utils/colors';

import HomeScreen from './src/screens/HomeScreen';
import FacultyScreen from './src/screens/FacultyScreen';
import CourseScreen from './src/screens/CourseScreen';
import QuizScreen from './src/screens/QuizScreen';
import AboutScreen from './src/screens/AboutScreen';

const Stack = createStackNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.secondary,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ 
            title: 'LUCT Prospectus',
            headerShown: false
          }}
        />
        <Stack.Screen 
          name="Faculty" 
          component={FacultyScreen} 
          options={({ route }) => ({ 
            title: route.params?.faculty?.name || 'Faculty' 
          })}
        />
        <Stack.Screen 
          name="Course" 
          component={CourseScreen} 
          options={{ title: 'Course Details' }}
        />
        <Stack.Screen 
          name="Quiz" 
          component={QuizScreen} 
          options={{ title: 'Career Guide Quiz' }}
        />
        <Stack.Screen 
          name="About" 
          component={AboutScreen} 
          options={{ title: 'Contact Us' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <StatusBar style="light" backgroundColor={colors.secondary} />
      <AppNavigator />
    </ThemeProvider>
  );
}