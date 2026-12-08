
import { useState } from "react";
import { Package, CheckCircle2, Circle } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import type { Order, OrderStatus } from "../types/order";

const orderSteps: OrderStatus[] = [
  "Order Placed",
  "Order Confirmed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

function TrackOrder() {
  const { user } = useAuth();

  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");

  const handleTrackOrder = () => {
    setError("");
    setOrder(null);

    if (!orderId.trim()) {
      setError("Please enter your order ID.");
      return;
    }

    if (!user) {
      setError("Please log in to track your order.");
      return;
    }

    try {
      const savedOrders = localStorage.getItem("elora-orders");

      if (!savedOrders) {
        setError("No orders found.");
        return;
      }

      const parsedOrders: Order[] = JSON.parse(savedOrders);

      const foundOrder = parsedOrders.find(
        (item) =>
          item.orderId.toLowerCase() === orderId.trim().toLowerCase() &&
          item.userId === user.id
      );

      if (!foundOrder) {
        setError("Order not found. Please check your order ID.");
        return;
      }

      setOrder({
        ...foundOrder,
        status: foundOrder.status ?? "Order Placed",
      });
    } catch {
      setError("Unable to retrieve order details. Please try again.");
    }
  };

  const currentStep = order
    ? orderSteps.indexOf(order.status)
    : -1;

  return (
    <main className="min-h-screen bg-[#F8F6F1] px-5 py-12 md:px-8 md:py-16">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-10">
          <Package size={38} className="mx-auto mb-4 text-stone-700" />

          <h1 className="text-3xl md:text-4xl font-serif text-stone-800 mb-3">
            Track Your Order
          </h1>

          <p className="text-stone-500 text-sm md:text-base">
            Enter your order ID to check your order progress.
          </p>
        </div>

        {/* Order ID Search */}
        <div className="bg-white p-5 md:p-8 shadow-sm mb-8">
          <label className="block text-sm text-stone-600 mb-2">
            Order ID
          </label>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. ELORA-123456789"
              className="flex-1 min-w-0 border border-stone-300 px-4 py-3 outline-none focus:border-stone-700"
            />

            <button
              onClick={handleTrackOrder}
              className="bg-[#292524] text-white px-7 py-3 text-sm uppercase tracking-widest hover:bg-stone-700 transition"
            >
              Track Order
            </button>
          </div>

          {error && (
            <p className="text-red-600 text-sm mt-3">
              {error}
            </p>
          )}
        </div>

        {/* Order Details */}
        {order && (
          <div className="bg-white p-5 md:p-8 shadow-sm">

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b border-stone-200 pb-5 mb-6">
              <div>
                <p className="text-xs text-stone-500 mb-1">
                  Order ID
                </p>
                <h2 className="font-medium text-stone-800 break-all">
                  {order.orderId}
                </h2>
              </div>

              <span className="bg-[#F0EDE6] text-stone-700 px-4 py-2 text-xs uppercase tracking-wider w-fit">
                {order.status}
              </span>
            </div>

            {/* Progress Timeline */}
            <h3 className="font-serif text-xl text-stone-800 mb-6">
              Order Progress
            </h3>

            <div className="space-y-6 mb-10">
              {orderSteps.map((step, index) => {
                const completed = index <= currentStep;

                return (
                  <div key={step} className="flex items-start gap-4">
                    <div className="pt-0.5">
                      {completed ? (
                        <CheckCircle2
                          size={22}
                          className="text-green-700"
                        />
                      ) : (
                        <Circle
                          size={22}
                          className="text-stone-300"
                        />
                      )}
                    </div>

                    <div>
                      <p
                        className={`text-sm ${
                          completed
                            ? "text-stone-800 font-medium"
                            : "text-stone-400"
                        }`}
                      >
                        {step}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="border-t border-stone-200 pt-6 space-y-4">
              <h3 className="font-serif text-xl text-stone-800">
                Order Details
              </h3>

              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-4 text-sm"
                >
                  <span className="text-stone-600">
                    {item.name} × {item.quantity}
                  </span>

                  <span className="text-stone-800">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}

              <div className="flex justify-between border-t border-stone-200 pt-4 font-medium">
                <span>Total Amount</span>
                <span>₹{order.total}</span>
              </div>

              <div className="pt-3 text-sm text-stone-500 space-y-2">
                <p>
                  <strong>Payment:</strong> {order.paymentMethod}
                </p>

                <p>
                  <strong>Delivery Address:</strong>{" "}
                  {order.deliveryDetails.address},{" "}
                  {order.deliveryDetails.city},{" "}
                  {order.deliveryDetails.state} -{" "}
                  {order.deliveryDetails.pincode}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default TrackOrder;
