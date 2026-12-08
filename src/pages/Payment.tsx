import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { QrCode, Banknote, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import type { Order } from "../types/order";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const { cartItems, removeFromCart } = useCart();

  const order = (location.state as { order?: Order } | null)?.order;

  const [paymentMethod, setPaymentMethod] = useState<"UPI" | "COD">("COD");

  if (!order) {
    return (
      <main className="min-h-screen bg-[#F8F6F1] flex items-center justify-center px-5">
        <div className="text-center">
          <h1 className="text-2xl font-serif text-stone-800">No order found</h1>
          <p className="text-stone-500 mt-2">Please complete checkout first.</p>
          <button
            onClick={() => navigate("/checkout")}
            className="mt-5 bg-stone-800 text-white px-6 py-3"
          >
            Return to Checkout
          </button>
        </div>
      </main>
    );
  }

  const handleConfirmPayment = () => {
    const finalOrder: Order = {
      ...order,
      paymentMethod:
        paymentMethod === "UPI" ? "UPI QR (Demo)" : "Cash on Delivery",
    };

    let savedOrders: Order[] = [];

    try {
      const existingOrders = localStorage.getItem("elora-orders");

      if (existingOrders) {
        const parsedOrders: unknown = JSON.parse(existingOrders);

        if (Array.isArray(parsedOrders)) {
          savedOrders = parsedOrders as Order[];
        }
      }
    } catch {
      savedOrders = [];
    }

    savedOrders.push(finalOrder);

    localStorage.setItem("elora-orders", JSON.stringify(savedOrders));

    cartItems.forEach((item) => removeFromCart(item.id));

    navigate("/order-confirmation", {
      state: finalOrder,
      replace: true,
    });
  };

  return (
    <main className="min-h-screen bg-[#F8F6F1] px-5 py-12 md:py-16">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-serif text-stone-800">
            Choose Payment Method
          </h1>

          <p className="text-stone-500 text-sm mt-3">
            Select how you would like to pay for your order.
          </p>
        </div>

        {/* Order Amount */}
        <div className="bg-white p-5 mb-6 flex justify-between items-center">
          <span className="text-stone-600 text-sm">Total Amount</span>

          <span className="text-xl font-medium text-stone-800">
            ₹{order.total}
          </span>
        </div>

        {/* UPI Option */}
        <button
          type="button"
          onClick={() => setPaymentMethod("UPI")}
          className={`w-full bg-white p-5 md:p-7 mb-5 text-left border transition ${
            paymentMethod === "UPI" ? "border-stone-800" : "border-stone-200"
          }`}
        >
          <div className="flex items-center gap-4">
            <QrCode size={26} className="text-stone-700" />

            <div>
              <h2 className="text-lg font-serif text-stone-800">
                UPI / QR Payment
              </h2>
              <p className="text-sm text-stone-500 mt-1">
                Scan and pay using your UPI app.
              </p>
            </div>

            <div className="ml-auto">
              {paymentMethod === "UPI" && (
                <CheckCircle2 className="text-stone-800" />
              )}
            </div>
          </div>
        </button>

        {/* QR Placeholder */}
        {paymentMethod === "UPI" && (
          <div className="bg-white p-6 mb-5 text-center">
            <h3 className="font-serif text-xl text-stone-800 mb-4">
              Scan to Pay
            </h3>

            <div className="w-48 h-48 mx-auto bg-white p-2 border border-stone-200">
              <img
                src="/images/qr-code.jpeg"
                alt="ELORA UPI Payment QR Code"
                className="w-full h-full object-contain"
              />
            </div>

            <p className="text-xs text-stone-500 mt-4">
              Scan the QR code using your UPI app to pay.
            </p>
          </div>
        )}

        {/* COD Option */}
        <button
          type="button"
          onClick={() => setPaymentMethod("COD")}
          className={`w-full bg-white p-5 md:p-7 text-left border transition ${
            paymentMethod === "COD" ? "border-stone-800" : "border-stone-200"
          }`}
        >
          <div className="flex items-center gap-4">
            <Banknote size={26} className="text-stone-700" />

            <div>
              <h2 className="text-lg font-serif text-stone-800">
                Cash on Delivery
              </h2>
              <p className="text-sm text-stone-500 mt-1">
                Pay when your order arrives.
              </p>
            </div>

            <div className="ml-auto">
              {paymentMethod === "COD" && (
                <CheckCircle2 className="text-stone-800" />
              )}
            </div>
          </div>
        </button>

        {/* Confirm Order */}
        <button
          type="button"
          onClick={handleConfirmPayment}
          className="w-full mt-8 bg-[#292524] text-white py-4 uppercase tracking-widest text-sm hover:bg-stone-700 transition"
        >
          Confirm Order
        </button>
      </div>
    </main>
  );
}

export default Payment;
