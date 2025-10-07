import Brand_01 from "../assets/img/brand/01.png";
import Brand_02 from "../assets/img/brand/02.png";
import Brand_03 from "../assets/img/brand/03.png";
import Brand_04 from "../assets/img/brand/04.png";
import Brand_05 from "../assets/img/brand/05.png";

export const brands = [Brand_01, Brand_02, Brand_03, Brand_04, Brand_05];

const Brand = () => {
  return (
    <div className="bg-bg-2 py-10 md:py-20">
      <ul className="max-w-6xl mx-auto grid gap-2 place-items-center grid-cols-2 xl:grid-cols-5 lg:grid-cols-4 md:grid-cols-3">
        {brands.map((brand, i) => (
          <li key={i}>
            <img className="w-40 md:w-50" src={brand} alt={brand} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Brand;
