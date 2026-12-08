
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Ourcollection from "../assets/Ourcollection.png";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productServices";
import type { Product } from "../types/product";

function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get("search") || "";

  const validCategories = ["All", "Cleanser", "Serum", "Moisturiser"];

  const categoryParam = searchParams.get("category");

  const selectedCategory =
    validCategories.find(
      (category) =>
        category.toLowerCase() === categoryParam?.toLowerCase()
    ) || "All";

  // Fetch products from backend
  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch {
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // Handle category filter
  const handleCategoryChange = (category: string) => {
    const newParams = new URLSearchParams(searchParams);

    if (category === "All") {
      newParams.delete("category");
    } else {
      newParams.set("category", category);
    }

    setSearchParams(newParams);
  };

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#F8F6F1]">

      {/* Collection Banner */}
      <section className="flex flex-col md:flex-row items-center px-5 md:px-10 py-8 gap-6 md:gap-5 bg-[#EAE4D9]">

        <div className="w-full md:w-1/2">
          <h1 className="text-3xl md:text-4xl font-serif text-stone-800 text-center">
            OUR COLLECTION
          </h1>

          <p className="text-center text-sm md:text-base text-stone-500 mt-4">
            Discover skincare essentials crafted for your everyday ritual.
          </p>
        </div>

        <div className="w-full md:w-1/2">
          <img
            src={Ourcollection}
            alt="Our collection"
            className="w-full h-48 sm:h-64 md:h-[300px] object-cover"
          />
        </div>
      </section>

      {/* Category Filters */}
      <section className="flex justify-center items-center gap-5 sm:gap-8 md:gap-10 mt-8 md:mt-12 px-4 flex-wrap">

        {validCategories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`pb-1 text-sm sm:text-base transition ${
              selectedCategory === category
                ? "text-stone-800 border-b border-stone-800"
                : "text-stone-500 hover:text-stone-800"
            }`}
          >
            {category}
          </button>
        ))}
      </section>

      {/* Products */}
      <section className="px-5 md:px-10 py-8 md:py-12">

        {loading ? (
          <p className="text-center">Loading products...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-center text-stone-500">
            No products found. Try another search.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

            {filteredProducts.map((product) => (
              <ProductCard
                id={product.id}
                key={product.id}
                name={product.name}
                category={product.category}
                price={product.price}
                image={product.image}
              />
            ))}

          </div>
        )}
      </section>
    </main>
  );
}

export default Shop;
