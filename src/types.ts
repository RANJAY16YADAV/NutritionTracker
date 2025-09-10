export interface MacroData {
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
}

export interface FoodEntry {
  id: string;
  user_id?: string;
  imageUrl: string;
  description: string;
  macros: MacroData;
  timestamp: Date;
  date: string; // YYYY-MM-DD format
}

export interface DailyTotals {
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
}

export interface User {
  id: string;
  email: string;
}