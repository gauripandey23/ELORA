import { Link } from "react-router-dom";

{/* contact us */}
function About() {
  return (
    
    <main className="min-h-screen bg-[#F8F6F1]">
      <section className="px-10 py-20 text-center">
        <p className="uppercase tracking-[0.3em] text-sm text-stone-500">
          Get to know us
        </p>

        <h1 className="text-5xl font-serif text-stone-800 mt-5">About ELORA</h1>

        <p className="max-w-3xl mx-auto text-stone-600 mt-8 leading-8">
          ELORA was created with a simple belief: skincare should be effortless,
          thoughtful and enjoyable. We bring together everyday skincare
          essentials that make taking care of your skin feel like a ritual
          rather than a routine.
        </p>
      </section>

      <section className="bg-[#EFEAE1] px-10 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-serif text-stone-800">Our Story</h2>

          <p className="mt-6 text-stone-600 leading-8">
            At ELORA, we believe that beauty begins with self-care. Our idea is
            to make everyday skincare simple and accessible by bringing
            essential products together in one place. From gentle cleansing to
            nourishing hydration, we want to make every step of your skincare
            journey feel special.
          </p>
        </div>
      </section>

      <section className="px-10 py-16 text-center">
        <h2 className="text-3xl font-serif text-stone-800">Our Philosophy</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12 max-w-5xl mx-auto">
          <div>
            <h3 className="text-xl font-serif text-stone-800">Simplicity</h3>
            <p className="mt-3 text-stone-600 leading-7">
              Skincare made simple, with everyday essentials that fit
              effortlessly into your routine.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-serif text-stone-800">
              Thoughtfulness
            </h3>
            <p className="mt-3 text-stone-600 leading-7">
              A thoughtful approach to choosing products for your daily skincare
              needs.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-serif text-stone-800">Self-Care</h3>
            <p className="mt-3 text-stone-600 leading-7">
              Making time for yourself and enjoying the little moments of your
              daily ritual.
            </p>
          </div>
        </div>
      </section>

      
      {/* contact us */}
      <section className="bg-[#EFEAE1] px-10 py-16 text-center">
        <p className="uppercase tracking-[0.3em] text-sm text-stone-500">
          We're here for you
        </p>

        <h2 className="text-3xl font-serif text-stone-800 mt-4">Contact Us</h2>

        <p className="max-w-xl mx-auto mt-5 text-stone-600 leading-7">
          Have a question about our products or need assistance? We'd love to
          hear from you. Get in touch with our team and we'll be happy to help.
        </p>

        <div className="mt-8 space-y-3 text-stone-700">
          <p>
            <span className="font-medium">Email:</span> hello@elora.com
          </p>

          <p>
            <span className="font-medium">Phone:</span> +91 98765 43210
          </p>
        </div>


        {/*direct link to mail*/}
        <a
          href="mailto:hello@elora.com"
          className="inline-block mt-8 border border-stone-800 px-8 py-3 text-sm text-stone-800 hover:bg-stone-800 hover:text-white transition"
        >
          EMAIL US
        </a>
      </section>


      {/*footer*/}
      <section className="bg-[#EFEAE1] px-10 py-16 text-center">
        <h2 className="text-3xl font-serif text-stone-800">
          Your Skin, Your Ritual.
        </h2>

        <p className="mt-4 text-stone-600">
          Discover your everyday skincare essentials with ELORA.
        </p>



        {/*Explore more section*/}
        <Link
          to="/products"
          className="inline-block mt-7 bg-stone-800 text-white px-8 py-3 hover:bg-stone-700 transition"
        >
          EXPLORE COLLECTION
        </Link>
      </section>
    </main>
  );
}

export default About;
