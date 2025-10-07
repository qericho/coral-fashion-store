import Popular_Img_0 from "../assets/img/popular/card-0.png";
import Popular_Img_1 from "../assets/img/popular/card-1.png";
import Popular_Img_2 from "../assets/img/popular/card-2.png";
import Popular_Img_3 from "../assets/img/popular/card-3.png";
import Popular_Img_4 from "../assets/img/popular/card-4.png";

const Popular = () => {
  return (
    <section className="py-16 px-4">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-4 max-w-6xl mx-auto">
        {/* Left image */}
        <div className="w-full lg:w-1/2 max-w-md lg:max-w-[500px] relative">
          <img
            className="w-full h-auto object-cover"
            src={Popular_Img_0}
            alt="Popular main"
          />

          {/* Text — top on mobile, rotated left on large */}
          <h4
            className="text-xl md:text-2xl lg:text-3xl tracking-wider font-semibold text-gray-800
            text-center my-2 lg:my-0 
            lg:absolute lg:top-1/2 lg:-left-65 lg:-translate-y-1/2 lg:rotate-270"
          >
            Explore new and popular styles
          </h4>
        </div>

        {/* Right grid */}
        <div className="w-full lg:w-1/2 max-w-md lg:max-w-[500px]">
          <div className="grid grid-cols-2 gap-2">
            <img
              className="w-full h-auto object-cover"
              src={Popular_Img_1}
              alt="01"
            />
            <img
              className="w-full h-auto object-cover"
              src={Popular_Img_2}
              alt="02"
            />
            <img
              className="w-full h-auto object-cover"
              src={Popular_Img_3}
              alt="03"
            />
            <img
              className="w-full h-auto object-cover"
              src={Popular_Img_4}
              alt="04"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Popular;
