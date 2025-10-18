// src/navigation/RootNavigator.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { User } from 'firebase/auth'; // User tipini import etmeyi unutmuyoruz

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import { RootStackParamList } from './types';
import MealDetailScreen from '../screens/MealDetailScreen';

// RootNavigator'ın alacağı prop'ların tipini tanımlıyoruz
type RootNavigatorProps = {
  user: User | null;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// Bileşenin artık bir 'user' prop'u aldığını belirtiyoruz
const RootNavigator = ({ user }: RootNavigatorProps) => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {user ? (
          // EĞER KULLANICI GİRİŞ YAPMIŞSA (user doluysa):
          // Ana uygulama ekranlarını göster
          <>
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'Tarifler' }} 
          />
          <Stack.Screen
            name="MealDetail"
            component={MealDetailScreen}
            options={{title: 'Tarif Detayı'}}
          />
          </>
          
        ) : (
          // EĞER KULLANICI GİRİŞ YAPMAMIŞSA (user null ise):
          // Giriş/Kayıt ekranlarını göster
          <>
            <Stack.Screen 
              name="Login" 
              component={LoginScreen} 
              options={{ headerShown: false }} 
            />
            <Stack.Screen 
              name="Register" 
              component={RegisterScreen} 
              options={{ headerShown: false }} 
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;