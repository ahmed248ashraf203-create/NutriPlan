export interface Ingredient {
  ingredient: string;
  measure: string;
}

export interface Meal {
  id: string;
  name: string;
  category: string;
  area: string | null;
  thumbnail: string;
  ingredients: Ingredient[];
  instructions: string[];
  youtube: string | null;
  source: string | null;
  tags: string[] | null;

  // Nutrition
  calories?: number;
  protein?: number;
  carbs?: number;
  fat?: number;
}

export interface Category {
  id: string;
  name: string;
  thumbnail: string;
}

export interface FoodLogItem {
  id: string;
  name: string;
  type: "meal" | "product";
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  date: string;
}
