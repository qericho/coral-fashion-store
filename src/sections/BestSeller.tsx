import React from "react";
import ProductCard from "../components/ProductCard";
import { bestSellers } from "../assets/data/BestSellers";
import Title from "../components/Title";

const BestSellers: React.FC = () => {
  return (
    <section className="bg-white py-10 md:py-20">
      <div className="md:max-w-6xl mx-auto px-4">
        <Title title="Best Seller" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
