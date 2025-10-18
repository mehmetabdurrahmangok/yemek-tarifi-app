// src/screens/MealDetailScreen.tsx

import React, { useState, useEffect } from 'react';
// ScrollView'ı ekliyoruz, çünkü tarif uzun olabilir
import { View, Text, StyleSheet, ActivityIndicator, Image, ScrollView } from 'react-native'; 
import { SafeAreaView } from 'react-native-safe-area-context';
import { MealDetailScreenProps } from '../navigation/types';
import { Meal, MealApiResponse } from '../navigation/types'; // Meal ve MealApiResponse'ı import et

const MealDetailScreen = ({ route }: MealDetailScreenProps) => {
  const { mealId } = route.params;

  // YENİ STATE'LER:
  // Gelen tek bir yemeğin tüm detaylarını tutacak state
  const [mealDetail, setMealDetail] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect'i bir sonraki adımda buraya ekleyeceğiz
   useEffect(() => {
    const fetchMealDetail = async () => {
      // ID'ye göre detay getiren API'nin uç noktası
      const API_URL = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`;

      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error("Tarif detayı çekilirken bir sorun oluştu.");
        }
        
        const data: MealApiResponse = await response.json();
        
        // Bu API, 'meals' dizisi içinde tek bir eleman döndürür.
        // Dizi doluysa ve ilk elemanı varsa, onu state'e aktar.
        if (data.meals && data.meals.length > 0) {
          setMealDetail(data.meals[0]);
        } else {
          throw new Error("Bu ID'ye sahip bir tarif bulunamadı.");
        }
        
      } catch (e: any) {
        setError(e.message);
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchMealDetail();
  }, [mealId]);

  // MealDetailScreen.tsx dosyasında, useEffect'in bittiği yerden itibaren bu kodu yapıştırın.

  const renderContent = () => {
    // 1. Yüklenme durumu
    if (loading) {
      return <ActivityIndicator size="large" color="#ffa500" style={styles.centered} />;
    }

    // 2. Hata durumu
    if (error) {
      return <Text style={[styles.centered, styles.errorText]}>{error}</Text>;
    }

    // 3. Veri başarıyla geldiyse
    if (mealDetail) {
      // Malzemeleri ve ölçüleri birleştiren yardımcı fonksiyon
      const getIngredients = (meal: Meal): string[] => {
        const ingredients: string[] = [];
        // API'de 20'ye kadar malzeme alanı var (strIngredient1, strIngredient2, ...)
        for (let i = 1; i <= 20; i++) {
          const ingredient = meal[`strIngredient${i}` as keyof Meal];
          const measure = meal[`strMeasure${i}` as keyof Meal];
          
          // Malzeme boş değilse listeye ekle
          if (ingredient) {
            ingredients.push(`${measure} ${ingredient}`);
          } else {
            // İlk boş malzemeyi bulduğunda döngüyü kır (daha fazla malzeme yoktur)
            break;
          }
        }
        return ingredients;
      };

      const ingredientsList = getIngredients(mealDetail);

      return (
        <ScrollView>
          <Image source={{ uri: mealDetail.strMealThumb }} style={styles.mealImage} />
          <View style={styles.detailsContainer}>
            <Text style={styles.title}>{mealDetail.strMeal}</Text>
            
            <Text style={styles.subtitle}>Malzemeler</Text>
            {ingredientsList.map((ingredient, index) => (
              <Text key={index} style={styles.ingredientText}>• {ingredient}</Text>
            ))}

            <Text style={styles.subtitle}>Yapılışı</Text>
            <Text style={styles.instructionsText}>{mealDetail.strInstructions}</Text>
          </View>
        </ScrollView>
      );
    }
    
    return null;
  };

  return (
    <SafeAreaView style={styles.container}>
      {renderContent()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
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
  mealImage: {
    width: '100%',
    height: 250,
  },
  detailsContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 5,
  },
  ingredientText: {
    fontSize: 16,
    lineHeight: 24,
  },
  instructionsText: {
    fontSize: 16,
    lineHeight: 26,
    textAlign: 'justify',
  },
});

export default MealDetailScreen;