const USDA_API_KEY = "zDuG8b0ZZg7tGaaURUYrvqYF9wvSnYWdLxWG682y";
export class NutritionApi {
    constructor() {
        this.baseUrl = "https://nutriplan-api.vercel.app/api";
    }
    async analyzeMeal(meal) {
        const ingredients = meal.ingredients.map((item) => `${item.measure} ${item.ingredient}`);
        const response = await fetch(`${this.baseUrl}/nutrition/analyze`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": USDA_API_KEY,
            },
            body: JSON.stringify({
                recipeName: meal.name,
                servings: 1,
                ingredients,
            }),
        });
        if (!response.ok) {
            throw new Error("Failed to analyze meal nutrition");
        }
        const data = await response.json();
        return data.data;
    }
}
