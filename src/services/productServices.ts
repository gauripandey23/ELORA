import type { Product } from "../types/product";

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/products`);
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const products: Product[] = await response.json();

  return products;
}
