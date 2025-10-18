import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// Hangi ekranların olduğunu ve hangi parametreleri alabileceklerini tanımlıyoruz.
export type RootStackParamList = {
  Login: undefined; // Login ekranı parametre almaz
  Register: undefined;
  Home: undefined; 
  MealDetail: { mealId: string };
};

// Ekran bileşenlerinde kullanılacak navigation ve route proplarının tiplerini tanımlıyoruz.
export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<RootStackParamList, 'Register'>;
export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type MealDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'MealDetail'>;

export interface Meal {
  idMeal: string;
  strMeal: string; // Yemeğin adı
  strMealThumb: string; // Yemeğin küçük resmi
  strInstructions: string; // Yapılış talimatları
  // Malzemeler (strIngredient1, strIngredient2, ...) ve ölçüler (strMeasure1, ...)
  // gibi birçok alan daha var, bunları daha sonra detay sayfasında kullanacağız.
  [key: string]: string | null; // Diğer tüm alanları kapsamak için
}

export interface MealApiResponse {
  meals: Meal[] | null; // API, yemek bulamazsa null dönebilir
}