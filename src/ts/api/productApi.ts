import { Product } from "../models/product";

export class ProductApi {
  private readonly baseUrl = "https://nutriplan-api.vercel.app/api";

  async searchProducts(query: string): Promise<Product[]> {
    const response = await fetch(
      `${this.baseUrl}/products/search?q=${encodeURIComponent(query)}&limit=25`,
    );

    if (!response.ok) {
      throw new Error("Failed to search products");
    }

    const data = await response.json();

    return data.results || data;
  }

  async getProductByBarcode(barcode: string): Promise<Product | null> {
    const response = await fetch(`${this.baseUrl}/products/barcode/${barcode}`);

    if (!response.ok) {
      throw new Error("Failed to fetch product by barcode");
    }

    const data = await response.json();

    return data.result || null;
  }
}
