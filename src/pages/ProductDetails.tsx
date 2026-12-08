
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProducts } from "../services/productServices";
import type { Product } from "../types/product";
import { useCart } from "../context/CartContext";
import { Minus, Plus } from "lucide-react";

function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();

  const cartItem = cartItems.find((item) => item.id === product?.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  useEffect(() => {
    async function fetchProduct() {
      try {
        const products = await getProducts();

        const selectedProduct = products.find(
          (item) => item.id === Number(id)
        );

        if (!selectedProduct) {
          setError("Product not found.");
          return;
        }

        setProduct(selectedProduct);
      } catch {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p className="text-center py-20">Loading product...</p>;
  }

  if (error || !product) {
    return (
      <p className="text-center py-20">
        {error || "Product not found."}
      </p>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F6F1] px-5 md:px-12 py-10 md:py-16">

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

        {/* Product Image */}
        <div className="bg-[#EFEAE1] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-[4/5] md:aspect-auto md:h-[550px] object-cover"
          />
        </div>

        {/* Product Information */}
        <div className="flex flex-col justify-center space-y-5 md:space-y-6">

          <p className="text-xs md:text-sm uppercase tracking-[0.2em] text-stone-500">
            {product.category}
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-800">
            {product.name}
          </h1>

          <p className="text-lg md:text-xl text-stone-700">
            ₹{product.price}
          </p>

          <p className="text-sm md:text-base text-stone-600 leading-7">
            {product.description}
          </p>

          {/* Ingredients */}
          <div className="space-y-2">
            <h3 className="font-serif text-lg md:text-xl text-stone-800">
              Key Ingredients
            </h3>

            <ul className="text-sm md:text-base text-stone-600 space-y-1">
              {product.ingredients.map((ingredient, index) => (
                <li key={index}>• {ingredient}</li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="space-y-2">
            <h3 className="font-serif text-lg md:text-xl text-stone-800">
              Benefits
            </h3>

            <ul className="text-sm md:text-base text-stone-600 space-y-1">
              {product.benefits.map((benefit, index) => (
                <li key={index}>• {benefit}</li>
              ))}
            </ul>
          </div>

          {/* Add to Cart and Quantity */}
          {quantity === 0 ? (
            <button
              onClick={() =>
                addToCart({
                  id: product.id,
                  name: product.name,
                  category: product.category,
                  price: product.price,
                  image: product.image,
                })
              }
              disabled={!product.inStock}
              className="w-full bg-[#292524] text-white py-4 md:py-5 uppercase tracking-[0.15em] text-xs md:text-sm font-medium hover:bg-[#44403C] transition duration-300 disabled:opacity-50"
            >
              {product.inStock ? "Add to Cart" : "Out of Stock"}
            </button>
          ) : (
            <>
              <div className="w-full flex items-center justify-center gap-10 bg-[#292524] text-white py-4 md:py-5">

                <button
                  onClick={() =>
                    quantity === 1
                      ? removeFromCart(product.id)
                      : updateQuantity(product.id, quantity - 1)
                  }
                  aria-label="Decrease quantity"
                >
                  <Minus size={18} />
                </button>

                <span className="text-sm">{quantity}</span>

                <button
                  onClick={() => updateQuantity(product.id, quantity + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={18} />
                </button>

              </div>

              {/* Proceed to Checkout */}
              <button
                onClick={() => navigate("/checkout")}
                className="w-full border border-stone-800 text-stone-800 py-4 md:py-5 uppercase tracking-[0.15em] text-xs md:text-sm font-medium hover:bg-stone-800 hover:text-white transition duration-300"
              >
                Proceed to Checkout
              </button>
            </>
          )}

        </div>
      </div>
    </main>
  );
}

export default ProductDetails;
