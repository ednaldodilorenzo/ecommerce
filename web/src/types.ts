export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  color: string;
  kind: "headphones" | "bottle" | "bag";
  badge?: string;
};
