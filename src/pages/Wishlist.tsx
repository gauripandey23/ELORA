
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen bg-[#F8F6F1] px-5 sm:px-8 md:px-12 py-12 md:py-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <Heart
          size={28}
          className="mx-auto mb-3 text-stone-700"
        />

        <h1 className="text-3xl md:text-4xl font-serif text-stone-800">
          MY WISHLIST
        </h1>

        <p className="text-sm text-stone-500 mt-3">
          Your favourite skincare essentials, all in one place.
        </p>
      </div>

      {/* Empty Wishlist */}
      {wishlistItems.length === 0 ? (
        <div className="text-center py-16">
          <Heart
            size={42}
            className="mx-auto mb-5 text-stone-400"
          />

          <h2 className="text-xl font-serif text-stone-800">
            Your wishlist is empty
          </h2>

          <p className="text-sm text-stone-500 mt-3">
            Save the products you love and find them here.
          </p>

          <Link
            to="/products"
            className="inline-block mt-7 bg-stone-800 text-white px-7 py-3 text-sm hover:bg-stone-700 transition"
          >
            Explore Products
          </Link>
        </div>
      ) : (

        /* Wishlist Products */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {wishlistItems.map((product) => (
            <div key={product.id} className="group">

              <Link to={`/products/${product.id}`}>
                <div className="bg-[#EFEAE1] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full aspect-[4/5] object-cover"
                  />
                </div>
              </Link>

              <div className="mt-4 space-y-2">

                <h2 className="text-lg font-serif text-stone-800">
                  {product.name}
                </h2>

                <p className="text-sm text-stone-500">
                  {product.category}
                </p>

                <p className="text-sm text-stone-700">
                  ₹{product.price}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">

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
                    className="flex-1 flex items-center justify-center gap-2 bg-stone-800 text-white px-4 py-3 text-sm hover:bg-stone-700 transition"
                  >
                    <ShoppingBag size={16} />
                    Add to Cart
                  </button>

                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="border border-stone-300 p-3 hover:bg-stone-200 transition"
                  >
                    <Trash2 size={18} />
                  </button>

                </div>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Wishlist;
