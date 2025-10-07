import Brand from "./components/Brand";
import Links from "./components/Links";
import Banner from "./sections/Banner";
import BestSellers from "./sections/BestSeller";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Nav from "./sections/Nav";
import Popular from "./sections/Popular";
import Products from "./sections/Products";

const App = () => {
  return (
    <>
      <Nav />
      <Links />
      <Hero />
      <Brand />
      <Popular />
      <Products />
      <Banner />
      <BestSellers />
      <CTA />
      <Footer />
    </>
  );
};

export default App;
