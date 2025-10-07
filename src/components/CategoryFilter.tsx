import React, { useState } from "react";
import { Filter, ChevronDown } from "lucide-react";

type CategoryFilterProps = {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
};

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  categories,
  activeCategory,
  onSelect,
}) => {
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Show only first 3 on the left
  const visibleCategories = categories.slice(0, 3);

  return (
    <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
      {/* Left: first 3 categories */}
      <div className="flex gap-4 flex-wrap">
        {visibleCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`text-sm font-medium transition cursor-pointer ${
              activeCategory === cat
                ? "text-black border-b-2 border-primary"
                : "text-gray-500 hover:text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Right: Filter Button */}
      <div className="relative">
        <button
          onClick={() => setShowFilterMenu(!showFilterMenu)}
          className="flex items-center gap-1 border border-gray-300 px-3 py-1 hover:bg-gray-100 transition"
        >
          <Filter size={18} />
          <span className="text-sm cursor-pointer">Filter</span>
          <ChevronDown size={14} />
        </button>

        {showFilterMenu && (
          <div className="absolute right-0 bg-white border border-gray-300 mt-2 shadow-md z-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onSelect(cat);
                  setShowFilterMenu(false);
                }}
                className={`block text-left w-full px-4 py-2 text-sm cursor-pointer ${
                  activeCategory === cat
                    ? "bg-gray-100 text-black"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryFilter;
