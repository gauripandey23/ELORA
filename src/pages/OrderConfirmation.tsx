import { Link, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";

type OrderItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type DeliveryDetails = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

type OrderDetails = {
  orderId: string;
  items: OrderItem[];
  total: number;
  deliveryDetails: DeliveryDetails;
};

function OrderConfirmation() {
  const location = useLocation();
  const order = location.state as OrderDetails | null;

  if (!order) {
    return (
      <main className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-5">
        <div className="text-center">
          <h1 className="text-2xl sm:text-3xl font-serif text-stone-800">
            No order found
          </h1>
          <Link
            to="/products"
            className="inline-block mt-6 bg-stone-800 text-white px-6 sm:px-8 py-3"
          >
            Explore Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F6F1] px-5 md:px-8 py-10 md:py-16">
      <div className="max-w-3xl mx-auto">
        {/* Confirmation Message */}
        <div className="text-center mb-8 md:mb-12">
          <CheckCircle size={52} className="mx-auto text-green-700 mb-5" />

          <h1 className="text-3xl sm:text-4xl font-serif text-stone-800">
            Order Confirmed!
          </h1>

          <p className="text-sm md:text-base text-stone-500 mt-3">
            Thank you for shopping with ELORA.
          </p>

          <p className="text-xs sm:text-sm text-stone-500 mt-4 break-all">
            Order ID: {order.orderId}
          </p>
        </div>

        {/* Order Summary */}
        <section className="bg-white p-5 sm:p-8 shadow-sm mb-6 md:mb-8">
          <h2 className="text-xl sm:text-2xl font-serif text-stone-800 mb-5 md:mb-6">
            Order Summary
          </h2>

          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-3 border-b border-stone-200 py-4"
            >
              <div className="min-w-0">
                <p className="text-sm sm:text-base text-stone-800 break-words">
                  {item.name}
                </p>
                <p className="text-xs sm:text-sm text-stone-500 mt-1">
                  Quantity: {item.quantity}
                </p>
              </div>

              <p className="text-sm sm:text-base text-stone-800 whitespace-nowrap">
                ₹{item.price * item.quantity}
              </p>
            </div>
          ))}

          <div className="flex justify-between gap-3 font-semibold mt-6 text-sm sm:text-base">
            <p>Total Amount</p>
            <p className="whitespace-nowrap">₹{order.total}</p>
          </div>

          <p className="text-xs text-stone-500 mt-3">
            Payment method: Cash on Delivery
          </p>
        </section>

        {/* Delivery Details */}
        <section className="bg-white p-5 sm:p-8 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-serif text-stone-800 mb-5">
            Delivery Details
          </h2>

          <div className="text-sm sm:text-base space-y-2 break-words">
            <p className="text-stone-800 font-medium">
              {order.deliveryDetails.fullName}
            </p>

            <p className="text-stone-600">{order.deliveryDetails.address}</p>

            <p className="text-stone-600">
              {order.deliveryDetails.city}, {order.deliveryDetails.state} -{" "}
              {order.deliveryDetails.pincode}
            </p>

            <p className="text-stone-600 pt-2">{order.deliveryDetails.phone}</p>

            <p className="text-stone-600 break-all">
              {order.deliveryDetails.email}
            </p>
          </div>
        </section>

        {/* Continue Shopping */}
        <div className="text-center mt-8 md:mt-10">
          <Link
            to="/track-order"
            className="inline-block w-full sm:w-auto border border-stone-800 text-stone-800 px-8 sm:px-10 py-4 text-xs sm:text-sm uppercase tracking-widest hover:bg-stone-200 transition text-center"
          >
            Track Your Order
          </Link>
          <Link
            to="/products"
            className="inline-block w-full sm:w-auto bg-stone-800 text-white px-8 sm:px-10 py-4 text-xs sm:text-sm uppercase tracking-widest hover:bg-stone-700 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}

export default OrderConfirmation;
