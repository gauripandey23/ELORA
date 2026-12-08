import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { Minus, Plus, Heart } from "lucide-react";
import { Link } from "react-router-dom";

type ProductCardProps = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
};

function ProductCard({ id, name, category, price, image }: ProductCardProps) {
  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(id);

  const cartItem = cartItems.find((item) => item.id === id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="group min-w-0">
      {/* Product Image */}
      <div className="relative bg-[#EFEAE1] overflow-hidden">
        <Link to={`/products/${id}`}>
          <img
            src={image}
            alt={name}
            className="w-full aspect-[4/5] object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist({ id, name, category, price, image })}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm hover:scale-110 transition"
        >
          <Heart
            size={20}
            className={
              wishlisted ? "fill-red-500 text-red-500" : "text-stone-700"
            }
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="mt-3 md:mt-4 space-y-2">
        <Link to={`/products/${id}`}>
          <h2 className="text-base sm:text-lg font-serif text-stone-800 hover:text-stone-500 transition">
            {name}
          </h2>
        </Link>

        <p className="text-sm text-stone-500">{category}</p>

        <p className="text-sm text-stone-700">₹{price}</p>

        {/* Add to Cart */}
        {quantity === 0 ? (
          <button
            onClick={() => addToCart({ id, name, category, price, image })}
            className="mt-2 w-full sm:w-auto border border-stone-800 px-5 py-2.5 text-sm hover:bg-stone-800 hover:text-white transition"
          >
            Add to Cart
          </button>
        ) : (
          <div className="mt-2 flex items-center justify-center sm:justify-start gap-5 border border-stone-800 w-full sm:w-fit px-4 py-2.5">
            <button
              onClick={() =>
                quantity === 1
                  ? removeFromCart(id)
                  : updateQuantity(id, quantity - 1)
              }
              aria-label="Decrease quantity"
            >
              <Minus size={16} />
            </button>

            <span className="text-sm font-medium">{quantity}</span>

            <button
              onClick={() => updateQuantity(id, quantity + 1)}
              aria-label="Increase quantity"
            >
              <Plus size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductCard;
