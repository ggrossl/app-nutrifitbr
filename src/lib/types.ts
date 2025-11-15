// Types para o NutriFit BR

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female' | 'other';
  goal: 'lose' | 'maintain' | 'gain';
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';
  isPremium: boolean;
  createdAt: Date;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  serving: string;
  isPremium?: boolean;
}

export interface Meal {
  id: string;
  userId: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foodItems: FoodItem[];
  date: Date;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface DietPlan {
  id: string;
  name: string;
  description: string;
  targetCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
  };
  isPremium: boolean;
  meals: {
    type: string;
    foods: string[];
  }[];
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  exercises: Exercise[];
  duration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  isPremium: boolean;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  rest: number;
  description: string;
}

export interface FastingSession {
  id: string;
  userId: string;
  protocol: '16:8' | '18:6' | '20:4' | '24h';
  startTime: Date;
  endTime: Date;
  isActive: boolean;
  isPremium: boolean;
}

export interface WeightEntry {
  id: string;
  userId: string;
  weight: number;
  date: Date;
}

export interface WaterEntry {
  id: string;
  userId: string;
  amount: number;
  date: Date;
}

export interface DailyLesson {
  id: string;
  title: string;
  content: string;
  category: 'nutrition' | 'psychology' | 'habits' | 'exercise';
  isPremium: boolean;
  date: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  plan: 'monthly' | 'yearly';
  price: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
}

export interface DailyStats {
  caloriesConsumed: number;
  caloriesTarget: number;
  proteinConsumed: number;
  proteinTarget: number;
  carbsConsumed: number;
  carbsTarget: number;
  fatConsumed: number;
  fatTarget: number;
  waterConsumed: number;
  waterTarget: number;
  weight: number;
  fastingActive: boolean;
  fastingTimeRemaining?: number;
}
