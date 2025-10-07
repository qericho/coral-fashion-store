import { ShoppingBag } from "lucide-react";
import Hero_Img from "../assets/img/hero-img.png";
import Hero_Img2 from "../assets/img/hero-img-2.png";

const Hero = () => {
  return (
    <section className="px-8 py-10 xl:py-16 bg-bg-1">
      <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-0">
        {/* Left */}
        <div className="max-w-lg space-y-7 lg:space-y-20 flex flex-col items-start">
          <h1 className="text-5xl lg:text-6xl text-dark">Collections</h1>
          <p className="text-dark leading-8 text-xl lg:text-2xl">
            You can explore and shop many different collections from various
            brands here.
          </p>
          <button className="z-1 flex items-center gap-2 bg-black text-white px-5 py-3 hover:bg-primary cursor-pointer transition">
            <ShoppingBag size={18} /> Shop Now
          </button>
        </div>

        {/* Right */}
        <div className="max-w-[300px] lg:max-w-[442px] max-h-[400px] lg:max-h-[562px] relative right-0 xl:right-8">
          {/* Offset outline */}
          <div className="absolute w-full h-full rounded-br-[200px] border-2 border-gray-300 translate-x-3 translate-y-3"></div>

          {/* Main image with purple border */}
          <img
            src={Hero_Img}
            alt="hero-img"
            className="z-1 relative w-full h-full object-cover rounded-br-[200px]"
          />
        </div>
      </div>
      <div className="absolute bottom-0 left-0">
        <img src={Hero_Img2} alt="hero-img-2" />
      </div>
    </section>
  );
};

export default Hero;
