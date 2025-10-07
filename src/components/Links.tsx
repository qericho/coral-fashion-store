import { useState, useEffect } from "react";

const Links = () => {
  const [showAll, setShowAll] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  const categories = [
    { name: "Jewelry & Accessories", path: "/jewelry-accessories" },
    { name: "Clothing & Shoes", path: "/clothing-shoes" },
    { name: "Home & Living", path: "/home-living" },
    { name: "Wedding & Party", path: "/wedding-party" },
    { name: "Toys & Entertainment", path: "/toys-entertainment" },
    { name: "Art & Collectibles", path: "/art-collectibles" },
    { name: "Craft Supplies & Tools", path: "/craft-supplies-tools" },
  ];

  // Detect screen size dynamically
  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 640); // Tailwind's `sm` breakpoint = 640px
    };

    handleResize(); // Run once on mount
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // show only 4 items on small screens
  const visibleCategories =
    isSmallScreen && !showAll ? categories.slice(0, 3) : categories;

  return (
    <div className="w-full bg-bg-1 py-3">
      <ul className="flex flex-wrap px-2 xl:px-0 justify-center xl:justify-between items-center gap-x-8 gap-y-4 text-sm max-w-6xl mx-auto">
        {visibleCategories.map((item, index) => (
          <li
            key={index}
            className="cursor-pointer hover:text-primary transition-colors"
          >
            {item.name}
          </li>
        ))}
      </ul>

      {/* Only show See More button on small screens */}
      {isSmallScreen && (
        <div className="flex justify-center mt-3">
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-sm hover:text-primary transition-colors cursor-pointer"
          >
            {showAll ? "See Less" : "See More"}
          </button>
        </div>
      )}
    </div>
  );
};

export default Links;
