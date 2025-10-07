import Top_Products_0 from "../img/top-products/top-product-0.png";
import Top_Products_1 from "../img/top-products/top-product-1.png";
import Top_Products_2 from "../img/top-products/top-product-2.png";
import Top_Products_3 from "../img/top-products/top-product-3.png";
import Top_Products_4 from "../img/top-products/top-product-4.png";
import Top_Products_5 from "../img/top-products/top-product-5.png";
import Top_Products_6 from "../img/top-products/top-product-6.png";
import Top_Products_7 from "../img/top-products/top-product-7.png";

import type { ProductType } from "../../types/product-types";

export const products: ProductType[] = [
  {
    id: 0,
    name: "Basic Dress Green",
    category: "Dress",
    price: 49.99,
    img: Top_Products_0,
  },
  {
    id: 1,
    name: "Nike Sportswear Futura Luxe",
    category: "Bag",
    price: 63.85,
    img: Top_Products_1,
  },
  {
    id: 2,
    name: "Geometric print Scarf",
    category: "Scarf",
    price: 130,
    img: Top_Products_2,
  },
  {
    id: 3,
    name: "Geometric Print Scarf",
    category: "Scarf",
    price: 53,
    img: Top_Products_3,
  },
  {
    id: 4,
    name: "Reserved Hoodie",
    category: "Hoodie",
    price: 155,
    oldPrice: 364,
    label: "SALE",
    img: Top_Products_4,
  },
  {
    id: 5,
    name: "Yellow Reserved Hoodie",
    category: "Hoodie",
    price: 236,
    label: "HOT",
    img: Top_Products_5,
  },
  {
    id: 6,
    name: "Nike Sportswear Futura Luxe",
    category: "Glasses",
    price: 420,
    img: Top_Products_6,
  },
  {
    id: 7,
    name: "Classic Jagger Jeans",
    category: "Pants",
    price: 420,
    img: Top_Products_7,
  },
];
