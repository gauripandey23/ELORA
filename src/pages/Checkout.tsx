
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import type { Order, DeliveryDetails } from "../types/order";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems } = useCart();
  const { user } = useAuth();

  const [formData, setFormData] = useState<DeliveryDetails>({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!user) {
      alert("Please log in before placing an order.");
      navigate("/login");
      return;
    }

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.state.trim() ||
      !formData.pincode.trim()
    ) {
      alert("Please fill in all the fields.");
      return;
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    const pincodeRegex = /^\d{6}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!phoneRegex.test(formData.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!pincodeRegex.test(formData.pincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    const order: Order = {
      orderId: `ELORA-${Date.now()}`,
      userId: user.id,
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: subtotal,
      deliveryDetails: formData,
      paymentMethod: "",
      createdAt: new Date().toISOString(),
      status: "Order Placed",
    };

    navigate("/payment", {
      state: {
        order,
      },
    });
  };

  return (
    <main className="min-h-screen bg-[#F8F6F1] px-5 md:px-8 py-10 md:py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif text-stone-800 mb-3">
          Checkout
        </h1>

        <p className="text-sm md:text-base text-stone-500 mb-8 md:mb-10">
          Enter your delivery details to complete your order.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-5 sm:p-8 md:p-10 shadow-sm space-y-5 md:space-y-6"
        >
          <h2 className="text-xl md:text-2xl font-serif text-stone-800">
            Delivery Information
          </h2>

          {/*name*/}
          <div>
            <label className="block text-sm text-stone-600 mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) =>
                setFormData({ ...formData, fullName: e.target.value })
              }
              required
              className="w-full min-w-0 text-base border border-stone-300 px-4 py-3 outline-none focus:border-stone-700"
              placeholder="Enter your full name"
            />
          </div>

          {/*mail*/}
          <div>
            <label className="block text-sm text-stone-600 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
              className="w-full min-w-0 text-base border border-stone-300 px-4 py-3 outline-none focus:border-stone-700"
              placeholder="Enter your email"
            />
          </div>

          {/*nb*/}
          <div>
            <label className="block text-sm text-stone-600 mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              required
              maxLength={10}
              className="w-full min-w-0 text-base border border-stone-300 px-4 py-3 outline-none focus:border-stone-700"
              placeholder="Enter your phone number"
            />
          </div>

          {/*address*/}
          <div>
            <label className="block text-sm text-stone-600 mb-2">
              Street Address
            </label>
            <textarea
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              required
              rows={3}
              className="w-full min-w-0 text-base border border-stone-300 px-4 py-3 outline-none focus:border-stone-700 resize-none"
              placeholder="Enter your complete address"
            />
          </div>

          {/*city and state*/}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            <div>
              <label className="block text-sm text-stone-600 mb-2">
                City
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
                required
                className="w-full min-w-0 text-base border border-stone-300 px-4 py-3 outline-none focus:border-stone-700"
                placeholder="Enter your city"
              />
            </div>

            <div>
              <label className="block text-sm text-stone-600 mb-2">
                State
              </label>
              <input
                type="text"
                value={formData.state}
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value })
                }
                required
                className="w-full min-w-0 text-base border border-stone-300 px-4 py-3 outline-none focus:border-stone-700"
                placeholder="Enter your state"
              />
            </div>
          </div>

          {/*pin code*/}
          <div>
            <label className="block text-sm text-stone-600 mb-2">
              PIN Code
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={formData.pincode}
              onChange={(e) =>
                setFormData({ ...formData, pincode: e.target.value })
              }
              required
              maxLength={6}
              className="w-full min-w-0 text-base border border-stone-300 px-4 py-3 outline-none focus:border-stone-700"
              placeholder="Enter your 6-digit PIN code"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#292524] text-white py-4 uppercase tracking-widest text-xs sm:text-sm hover:bg-stone-700 transition"
          >
            Continue to Payment
          </button>
        </form>
      </div>
    </main>
  );
}

export default Checkout;
