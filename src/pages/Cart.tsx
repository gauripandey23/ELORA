
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";

function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-[#F8F6F1] px-5 md:px-6 py-8 md:py-12">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl md:text-4xl font-serif text-stone-800">
          Your Shopping Bag
        </h1>

        <p className="text-sm md:text-base text-stone-600 mt-3">
          Your skincare essentials, all in one place.
        </p>

        {cartItems.length === 0 ? (
          <div className="mt-12 md:mt-16 text-center py-12 md:py-16">
            <h2 className="text-xl md:text-2xl font-serif text-stone-800">
              Your bag is empty
            </h2>

            <p className="text-sm md:text-base text-stone-600 mt-3">
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/products"
              className="inline-block mt-6 bg-stone-800 text-white px-8 py-3 hover:bg-stone-700 transition"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

            {/* Cart Products */}
            <div className="lg:col-span-2 space-y-6 md:space-y-8">

              <p className="text-sm md:text-base text-stone-600">
                {totalItems} items in your bag
              </p>

              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 sm:gap-6 border-b border-stone-300 pb-6 md:pb-8"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-32 sm:w-32 sm:h-40 object-cover shrink-0"
                  />

                  <div className="flex-1 min-w-0 space-y-2 md:space-y-3">

                    <h2 className="text-base sm:text-xl font-serif text-stone-800">
                      {item.name}
                    </h2>

                    <p className="text-xs sm:text-sm text-stone-600">
                      {item.category}
                    </p>

                    <p className="text-sm text-stone-800">
                      ₹{item.price}
                    </p>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3 sm:gap-4 border border-stone-800 w-fit px-3 py-2">

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="text-sm">{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        <Plus size={15} />
                      </button>

                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex items-center gap-2 text-xs sm:text-sm text-stone-500 hover:text-red-700"
                    >
                      <Trash2 size={15} />
                      Remove
                    </button>

                  </div>

                  <p className="text-sm sm:text-base font-medium text-stone-800 whitespace-nowrap">
                    ₹{item.price * item.quantity}
                  </p>

                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="bg-[#EFEAE1] p-5 sm:p-6 h-fit">

              <h2 className="text-xl sm:text-2xl font-serif text-stone-800">
                Order Summary
              </h2>

              <div className="flex justify-between mt-6 md:mt-8 text-sm sm:text-base">
                <p className="text-stone-600">Subtotal</p>
                <p>₹{subtotal}</p>
              </div>

              <div className="flex justify-between mt-4 text-sm sm:text-base">
                <p className="text-stone-600">Shipping</p>
                <p>Free</p>
              </div>

              <div className="border-t border-stone-400 mt-6 pt-5 flex justify-between font-semibold">
                <p>Total</p>
                <p>₹{subtotal}</p>
              </div>

              <Link
                to="/checkout"
                className="block w-full mt-8 bg-stone-800 text-white py-3 text-center text-sm sm:text-base hover:bg-stone-700 transition"
              >
                Proceed to Checkout
              </Link>

              <Link
                to="/products"
                className="block text-center mt-5 text-sm text-stone-600 underline"
              >
                Continue Shopping
              </Link>

            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default Cart;
