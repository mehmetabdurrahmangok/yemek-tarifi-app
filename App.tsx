import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from './src/firebaseConfig'
import { RootStackParamList } from './src/navigation/types';

// Ekranlarımızı import ediyoruz
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import RootNavigator from './src/navigation/RootNavigator';
// Firebase bağlantısını başlatmak için config dosyasını bir kez import etmemiz yeterli
import './src/firebaseConfig';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  // TODO: Kullanıcının giriş yapıp yapmadığını kontrol eden bir mantık eklenecek.
  const userIsLoggedIn = false; // Şimdilik varsayılan olarak giriş yapılmamış kabul edelim.
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log("Auth durumu değişti, kullanıcı: ", currentUser?.email);
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return <RootNavigator user={user}/>;


  return (
    <NavigationContainer>
      <Stack.Navigator>
        {userIsLoggedIn ? (
          // Kullanıcı giriş yapmışsa gösterilecek ekranlar
          <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
        ) : (
          // Kullanıcı giriş yapmamışsa gösterilecek ekranlar
          <>
            <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Kayıt Ol' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
