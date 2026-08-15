export interface Product {
  barcode: string;
  name: string;
  brand: string;
  image: string;
  nutritionGrade: string;
  novaGroup: number;

  nutrients: {
    calories: number;
    fat: number;
    carbs: number;
    protein: number;
    sugar: number;
  };
}
