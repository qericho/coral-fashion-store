import BackgroundImage from "../assets/img/banner/banner-bg.png";
import LogoImage from "../assets/img/banner/banner-logo.png";
import Logo from "../assets/img/banner/logo.png";

const Banner = () => {
  return (
    <section
      style={{
        backgroundImage: `url(${BackgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      className="w-full h-[400px] md:h-[500px] lg:h-[600px] my-8 md:my-16 relative"
    >
      {/* Overlay for better text readability on mobile */}
      <div className="absolute inset-0 bg-opacity-20 md:bg-opacity-0"></div>

      <div className="relative h-full flex items-center justify-center md:justify-end px-6 md:px-12 lg:px-16 max-w-7xl mx-auto">
        <div className="flex flex-col items-center md:items-start space-y-4 md:space-y-6 text-center md:text-left">
          {/* Large decorative logo - hidden on mobile */}
          <img
            src={LogoImage}
            alt="Decorative Logo"
            className="hidden md:block absolute top-6 lg:top-10 right-0 w-64 lg:w-96 opacity-80"
          />

          {/* Main logo */}
          <img src={Logo} alt="Brand Logo" className="w-32 md:w-40 lg:w-48" />

          {/* Description */}
          <p className="text-white text-sm md:text-base lg:text-lg max-w-xs md:max-w-md leading-relaxed">
            The New Evening Wear Collection Exclusively Offered At The Reopened
            Giorgio Armani Boutique In Los Angeles.
          </p>

          {/* CTA Button */}
          <button className="bg-white text-black px-6 md:px-8 py-2 md:py-3 text-sm md:text-base font-medium hover:bg-gray-200 transition-colors duration-300 mt-2">
            See Collection
          </button>
        </div>
      </div>
    </section>
  );
};

export default Banner;
