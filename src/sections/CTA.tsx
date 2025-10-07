import Title from "../components/Title";
import Card1 from "../assets/img/cta-img/card-1.png";
import Card2 from "../assets/img/cta-img/card-2.png";
import Card3 from "../assets/img/cta-img/card-3.png";
import Card4 from "../assets/img/cta-img/card-4.png";
import Card5 from "../assets/img/cta-img/card-5.png";
import Card6 from "../assets/img/cta-img/card-6.png";

const CTA = () => {
  const images = [Card1, Card2, Card3, Card4, Card5, Card6];

  return (
    <section className="bg-bg-1 py-10 md:py-20">
      <div className="max-w-6xl mx-auto text-center px-4">
        <Title title="Follow products and discounts on Instagram" />

        {/* Instagram Images */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Instagram ${index + 1}`}
              className="w-24 h-24 object-cover rounded-md"
            />
          ))}
        </div>

        {/* Newsletter Subscription */}
        <h2 className="text-xl md:text-3xl font-semibold mb-4">
          Or Subscribe To The Newsletter
        </h2>
        <form className="flex justify-center  gap-2">
          <input
            type="email"
            placeholder="Email Address..."
            className="border-b border-gray-400 focus:outline-none px-2 py-1 w-70"
          />
          <button
            type="submit"
            className="text-sm text-gray-500 font-semibold px-2 py-1 border-b border-gray-400 cursor-pointer"
          >
            SUBMIT
          </button>
        </form>
      </div>
    </section>
  );
};

export default CTA;
