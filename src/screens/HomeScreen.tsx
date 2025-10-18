import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HomeScreenProps, MealApiResponse } from '../navigation/types';
import { Meal } from '../navigation/types';

const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const handleLogout = () => {
    // TODO: Firebase'den çıkış yapma ve Login ekranına yönlendirme
    console.log('Çıkış yapıldı.');
  };

  const [meals, setMeals] = useState<Meal[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMeals = async () => {
      const API_URL = "https://www.themealdb.com/api/json/v1/1/search.php?s=";

      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error("Veri çekilirken bir sorun oluştu");
        }
        const data: MealApiResponse = await response.json();
        if (data.meals) {
          setMeals(data.meals);
        } else {
          setMeals([]);
        }
      } catch (e: any) {
        setError(e.message);
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchMeals();
  }, []);

  const renderContent = () => {
    if (loading) {
      return <ActivityIndicator size='large' color='#ffa500' style={styles.centered}/>
    }
    if (error) {
      return <Text style={[styles.centered, styles.errorText]}>{error}</Text>;
    }
    return (
      <FlatList
        data={meals}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <TouchableOpacity 
          style={styles.mealItem}
          onPress={() => navigation.navigate('MealDetail', { mealId: item.idMeal })}
          >
            <Image source={{ uri: item.strMealThumb }} style={styles.mealImage} />
            <Text style={styles.mealTitle}>{item.strMeal}</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.centered}>Gösterilecek tarif bulunamadı.</Text>}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Bugün Ne Pişirsem?</Text>
      {renderContent()}
      
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
  // Yeni eklenen stiller:
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  mealImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 15,
  },
  mealTitle: {
    fontSize: 18,
    fontWeight: '500',
    flex: 1, // Uzun başlıkların sığmasını sağlar
  },
});

export default HomeScreen;
