
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  UserRound,
  Package,
  MapPin,
  Settings,
  LogOut,
  ShoppingBag,
  Pencil,
} from "lucide-react";

type Order = {
  orderId: string;
  userId: string;
  items: {
    id: number;
    name: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  deliveryDetails: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  paymentMethod: string;
  createdAt: string;
};

function getUserOrders(userId: string | undefined): Order[] {
  if (!userId) return [];

  try {
    const savedOrders = localStorage.getItem("elora-orders");

    if (!savedOrders) return [];

    const parsedOrders: unknown = JSON.parse(savedOrders);

    if (!Array.isArray(parsedOrders)) return [];

    return (parsedOrders as Order[])
      .filter((order) => order.userId === userId)
      .reverse();
  } catch {
    return [];
  }
}

function Profile() {
  const navigate = useNavigate();
  const { user, logout, updatePhone } = useAuth();

  const orders = getUserOrders(user?.id);
  const latestOrder = orders[0];

  const initialPhone =
    user?.phone || latestOrder?.deliveryDetails.phone || "";

  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [phone, setPhone] = useState(initialPhone);
  const [phoneError, setPhoneError] = useState("");
  const [phoneSuccess, setPhoneSuccess] = useState("");

  const handleSavePhone = () => {
    setPhoneError("");
    setPhoneSuccess("");

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(phone)) {
      setPhoneError("Please enter a valid 10-digit phone number.");
      return;
    }

    updatePhone(phone);

    setIsEditingPhone(false);
    setPhoneSuccess("Phone number updated successfully.");
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <main className="min-h-screen bg-[#F8F6F1] px-5 md:px-16 py-10 md:py-16">
      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8 md:mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500 mb-3">
            Welcome to ELORA
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-800">
            My Account
          </h1>

          <p className="text-sm md:text-base text-stone-500 mt-3">
            Manage your personal information and orders.
          </p>
        </div>

        {/* Personal Information */}
        <section className="bg-white p-5 sm:p-8 md:p-10 shadow-sm mb-6 md:mb-8">
          <div className="flex items-center gap-3 mb-6 md:mb-8">
            <UserRound className="text-stone-600 shrink-0" size={22} />

            <h2 className="text-lg md:text-xl font-serif text-stone-800">
              Personal Information
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">

            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
                Full Name
              </p>

              <p className="text-sm md:text-base text-stone-800 break-words">
                {user?.name || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
                Email Address
              </p>

              <p className="text-sm md:text-base text-stone-800 break-all">
                {user?.email || "Not available"}
              </p>
            </div>

            {/* Editable Phone Number */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs uppercase tracking-widest text-stone-400">
                  Phone Number
                </p>

                {!isEditingPhone && (
                  <button
                    type="button"
                    onClick={() => {
                      setPhone(
                        user?.phone ||
                        latestOrder?.deliveryDetails.phone ||
                        ""
                      );
                      setPhoneError("");
                      setPhoneSuccess("");
                      setIsEditingPhone(true);
                    }}
                    className="flex items-center gap-1 text-xs text-stone-600 hover:text-stone-900"
                  >
                    <Pencil size={13} />
                    Edit
                  </button>
                )}
              </div>

              {isEditingPhone ? (
                <div className="space-y-3">
                  <input
                    type="tel"
                    value={phone}
                    maxLength={10}
                    onChange={(e) =>
                      setPhone(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="Enter 10-digit phone number"
                    className="w-full min-w-0 border border-stone-300 px-4 py-3 outline-none focus:border-stone-800"
                  />

                  {phoneError && (
                    <p className="text-sm text-red-600">
                      {phoneError}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleSavePhone}
                      className="bg-stone-800 text-white px-5 py-2 text-sm hover:bg-stone-700"
                    >
                      Save
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsEditingPhone(false);
                        setPhone(
                          user?.phone ||
                          latestOrder?.deliveryDetails.phone ||
                          ""
                        );
                        setPhoneError("");
                      }}
                      className="border border-stone-300 px-5 py-2 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-sm md:text-base text-stone-800">
                  {user?.phone ||
                    latestOrder?.deliveryDetails.phone ||
                    "Not added"}
                </p>
              )}

              {phoneSuccess && (
                <p className="text-sm text-green-700 mt-2">
                  {phoneSuccess}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* My Orders */}
        <section className="bg-white p-5 sm:p-8 md:p-10 shadow-sm mb-6 md:mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Package className="text-stone-600 shrink-0" size={22} />

            <h2 className="text-lg md:text-xl font-serif text-stone-800">
              My Orders ({orders.length})
            </h2>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-8 md:py-10">
              <ShoppingBag
                size={35}
                className="mx-auto text-stone-400 mb-4"
              />

              <p className="text-sm md:text-base text-stone-700">
                You haven't placed any orders yet.
              </p>

              <p className="text-sm text-stone-400 mt-2">
                Your order history will appear here.
              </p>

              <Link
                to="/products"
                className="inline-block mt-6 bg-[#292524] text-white px-6 sm:px-8 py-3 text-xs uppercase tracking-widest hover:bg-stone-700 transition"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="space-y-5 md:space-y-6">
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  className="border border-stone-200 p-4 sm:p-5 md:p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-3 mb-5">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-stone-400">
                        Order ID
                      </p>

                      <p className="text-sm font-medium text-stone-800 mt-1 break-all">
                        {order.orderId}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-xs text-stone-400">
                        Order Date
                      </p>

                      <p className="text-sm text-stone-700 mt-1">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-stone-200 pt-4 space-y-3">
                    {order.items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between gap-3 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="text-stone-800 break-words">
                            {item.name}
                          </p>

                          <p className="text-stone-500 text-xs mt-1">
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <p className="text-stone-800 whitespace-nowrap">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-stone-200 mt-4 pt-4 flex justify-between items-center gap-3">
                    <div>
                      <p className="text-sm font-medium text-stone-800">
                        Total Amount
                      </p>

                      <p className="text-xs text-stone-500 mt-1">
                        {order.paymentMethod}
                      </p>
                    </div>

                    <p className="font-semibold text-sm sm:text-base text-stone-900 whitespace-nowrap">
                      ₹{order.total}
                    </p>
                  </div>

                  <div className="mt-4 bg-stone-100 px-3 sm:px-4 py-3 text-xs sm:text-sm text-stone-600 break-words">
                    Delivery to: {order.deliveryDetails.address},{" "}
                    {order.deliveryDetails.city},{" "}
                    {order.deliveryDetails.state} -{" "}
                    {order.deliveryDetails.pincode}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Saved Address */}
        <section className="bg-white p-5 sm:p-8 md:p-10 shadow-sm mb-6 md:mb-8">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="text-stone-600 shrink-0" size={22} />

            <h2 className="text-lg md:text-xl font-serif text-stone-800">
              Saved Address
            </h2>
          </div>

          {latestOrder ? (
            <div className="text-sm text-stone-700 space-y-2 break-words">
              <p>{latestOrder.deliveryDetails.fullName}</p>
              <p>{latestOrder.deliveryDetails.address}</p>
              <p>
                {latestOrder.deliveryDetails.city},{" "}
                {latestOrder.deliveryDetails.state} -{" "}
                {latestOrder.deliveryDetails.pincode}
              </p>
              <p>
                Phone: {user?.phone || latestOrder.deliveryDetails.phone}
              </p>
            </div>
          ) : (
            <p className="text-sm text-stone-500">
              No delivery address has been added yet.
            </p>
          )}
        </section>

        {/* Account Settings */}
        <section className="bg-white p-5 sm:p-8 md:p-10 shadow-sm mb-6 md:mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="text-stone-600 shrink-0" size={22} />

            <h2 className="text-lg md:text-xl font-serif text-stone-800">
              Account Settings
            </h2>
          </div>

          <p className="text-sm text-stone-500">
            Your account preferences and personal details will be managed here.
          </p>
        </section>

        {/* Logout */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-red-700 hover:text-red-900 transition"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

      </div>
    </main>
  );
}

export default Profile;
