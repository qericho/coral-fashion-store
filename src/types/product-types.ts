export type ProductType = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  label?: "HOT" | "SALE";
  img: string;
};
