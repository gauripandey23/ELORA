
import heroImage from "../assets/heroImage.png";
import cleanser from "../assets/cleanser.png";
import moisturiser from "../assets/moisturiser-3.png";
import serum from "../assets/serum.png";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="min-h-[70vh] flex flex-col md:flex-row items-center justify-center bg-[#F8F6F1] px-5 md:px-10 py-10 md:py-12 gap-8 md:gap-10">

        <div className="w-full md:w-1/2 pl-0 md:pl-4 text-center md:text-left">
          <p className="text-sm md:text-lg uppercase font-serif text-stone-800 mb-5 tracking-[0.2em]">
            The Art of Skincare
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-serif text-stone-800 leading-tight">
            Your Skin, Your Ritual.
          </h1>

          <p className="mt-4 text-base md:text-lg text-stone-600 max-w-xl mx-auto md:mx-0">
            Discover thoughtfully crafted skincare essentials for your everyday beauty ritual.
          </p>

          <Link
            to="/products"
            className="inline-block mt-8 bg-[#292524] text-white px-8 py-4 uppercase tracking-widest text-sm hover:bg-stone-700 transition"
          >
            SHOP NOW
          </Link>
        </div>

        <div className="w-full md:w-1/2 flex justify-center items-center">
          <img
            src={heroImage}
            alt="ELORA skincare collection"
            className="w-full max-w-md md:max-w-full h-auto object-contain"
          />
        </div>
      </section>

      {/* Shop By Category */}
      <section className="px-5 md:px-8 py-10 md:py-12">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-stone-800 text-center">
          SHOP BY CATEGORY
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-5 mt-10 md:mt-12">

          {/* Cleanser */}
          <Link
            to="/products?category=Cleanser"
            className="group cursor-pointer"
          >
            <img
              src={cleanser}
              alt="ELORA Gentle Cleanser"
              className="w-[75%] sm:w-[80%] h-auto object-contain mx-auto transition-transform duration-300 group-hover:scale-105"
            />

            <p className="mt-4 md:mt-5 text-center text-lg md:text-xl font-serif text-stone-800 group-hover:text-stone-500 transition">
              CLEANSER
            </p>
          </Link>

          {/* Moisturiser */}
          <Link
            to="/products?category=Moisturiser"
            className="group cursor-pointer"
          >
            <img
              src={moisturiser}
              alt="ELORA Gentle Moisturiser"
              className="w-[75%] sm:w-[80%] h-auto object-contain mx-auto transition-transform duration-300 group-hover:scale-105"
            />

            <p className="mt-4 md:mt-5 text-center text-lg md:text-xl font-serif text-stone-800 group-hover:text-stone-500 transition">
              MOISTURISER
            </p>
          </Link>

          {/* Serum */}
          <Link
            to="/products?category=Serum"
            className="group cursor-pointer"
          >
            <img
              src={serum}
              alt="ELORA Gentle Serum"
              className="w-[75%] sm:w-[80%] h-auto object-contain mx-auto transition-transform duration-300 group-hover:scale-105"
            />

            <p className="mt-4 md:mt-5 text-center text-lg md:text-xl font-serif text-stone-800 group-hover:text-stone-500 transition">
              SERUM
            </p>
          </Link>

        </div>
      </section>
    </main>
  );
}

export default Home;
