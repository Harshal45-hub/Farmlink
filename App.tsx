import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import AppNavigator from './Components/Navigation';
import { FarmerProvider } from './Components/FarmerContext';

export default function App() {
  return (
    <FarmerProvider>
      <NavigationContainer>
  <StatusBar backgroundColor="#2E7D32" barStyle="light-content" />
  <AppNavigator />
      </NavigationContainer>
    </FarmerProvider>
  );
}
