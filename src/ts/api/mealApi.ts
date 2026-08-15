// import { Meal } from "../models/meal.js";
// export class MealApi {
//   private readonly baseUrl = "https://nutriplan-api.vercel.app/api/meals";

//   async getMeals(): Promise<Meal[]> {
//     const response = await fetch(
//       `${this.baseUrl}/search?q=chicken&page=1&limit=25`,
//     );

//     if (!response.ok) {
//       throw new Error("Failed to fetch meals");
//     }

//     const data = await response.json();

//     return data.results;
//   }
// }
import { Meal, Category } from "../models/meal.js";
export class MealApi {
  private readonly baseUrl = "https://nutriplan-api.vercel.app/api/meals";

  async getMeals(): Promise<Meal[]> {
    const response = await fetch(
      `${this.baseUrl}/search?q=chicken&page=1&limit=25`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch meals");
    }

    const data = await response.json();

    return data.results;
  }

  async getCategories() {
    const response = await fetch(`${this.baseUrl}/categories`);

    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }

    const data = await response.json();

    return data.results;
  }

  async getAreas() {
    const response = await fetch(`${this.baseUrl}/areas`);

    if (!response.ok) {
      throw new Error("Failed to fetch areas");
    }

    const data = await response.json();

    return data.results;
  }
  async getMealsByCategory(category: string): Promise<Meal[]> {
    const response = await fetch(
      `${this.baseUrl}/filter?category=${category}&page=1&limit=25`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch meals by category");
    }

    const data = await response.json();

    return data.results;
  }
  async searchMeals(query: string): Promise<Meal[]> {
    const response = await fetch(
      `${this.baseUrl}/search?q=${encodeURIComponent(query)}&page=1&limit=25`,
    );

    if (!response.ok) {
      throw new Error("Failed to search meals");
    }

    const data = await response.json();

    return data.results;
  }
  async getMealsByArea(area: string): Promise<Meal[]> {
    const response = await fetch(
      `${this.baseUrl}/filter?area=${encodeURIComponent(area)}&page=1&limit=25`,
    );

    if (!response.ok) {
      throw new Error("Failed to fetch meals by area");
    }

    const data = await response.json();

    return data.results;
  }
  async getMealById(id: string): Promise<Meal> {
    const response = await fetch(`${this.baseUrl}/${id}`);

    if (!response.ok) {
      throw new Error("Failed to fetch meal details");
    }

    const data = await response.json();

    console.log(data.result);

    return data.result;
  }
}
