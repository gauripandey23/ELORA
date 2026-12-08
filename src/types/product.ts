export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  ingredients: string[];
  benefits: string[];
  image: string;
  inStock: boolean;
};