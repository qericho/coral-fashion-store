import { useState } from "react";
import Title from "../components/Title";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import { products } from "../assets/data/products";

const categories = [
  "All",
  "Hoodie",
  "Dress",
  "Bag",
  "Scarf",
  "Pants",
  "Glasses",
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filtering
  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
        );

  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <Title title="Our Top Products" />

      <CategoryFilter
        categories={categories}
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
      />

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default Products;
