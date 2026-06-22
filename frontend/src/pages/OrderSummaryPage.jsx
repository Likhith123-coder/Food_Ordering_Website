import { motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  MapPin,
  CreditCard,
  Wallet,
  DollarSign,
  Check,
  ArrowLeft,
} from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import axios from "axios";

const getCookie = (name) => {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
};
export function OrderSummaryPage() {
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [isProcessing, setIsProcessing] = useState(false);
  const { cart, clearCart } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const cookieUser = getCookie("user");
    const isAuthenticated = Boolean(user) || Boolean(cookieUser);

    if (!isAuthenticated) {
      navigate("/login", { replace: true });
    }
  }, [user, navigate]);

  if (!user) {
    return null; // prevent UI flicker before redirect
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const deliveryFee = 0;
  const tax = 0;
  const total = subtotal + deliveryFee + tax;

  const paymentMethods = [
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: CreditCard,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "wallet",
      name: "Digital Wallet",
      icon: Wallet,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: "cash",
      name: "Cash on Delivery",
      icon: DollarSign,
      color: "from-green-500 to-green-600",
    },
  ];

  const handleConfirmOrder = async () => {
    const payload = {
      user,
      cart,
      paymentMode: selectedPayment,
      totalAmount:total,
    };

    const response = await axios.post(
      "http://localhost:8080/orders/place",
      payload,
      {
        withCredentials: true,
      },
    );

    if (response.status === 200 || response.status === 201) {
      setIsProcessing(true);
      clearCart();
      navigate(`/thank-you`);
    }

  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header  currentPage="order-summary" />

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 30, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-4 mb-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/cart")}
              className="p-3 bg-white/60 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <ArrowLeft className="w-6 h-6 text-purple-600" />
            </motion.button>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Order Summary
            </h1>
          </motion.div>

          {/* Progress Indicator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="backdrop-blur-xl bg-white/60 rounded-3xl p-6 mb-8 shadow-xl border border-white/20"
          >
            <div className="flex items-center justify-between">
              {["Cart", "Summary", "Payment", "Confirm"].map((step, index) => (
                <div key={step} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                        index <= 2
                          ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                          : "bg-gray-200 text-gray-400"
                      }`}
                    >
                      {index < 2 ? <Check className="w-6 h-6" /> : index + 1}
                    </motion.div>
                    <span className="mt-2 text-sm font-medium text-gray-600">
                      {step}
                    </span>
                  </div>
                  {index < 3 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className={`h-1 w-16 mx-2 ${
                        index < 2
                          ? "bg-gradient-to-r from-purple-600 to-pink-600"
                          : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Address & Payment */}
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery Address */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="backdrop-blur-xl bg-white/60 rounded-3xl p-6 shadow-xl border border-white/20"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Delivery Address
                  </h2>
                </div>
                <div className="bg-white/40 rounded-2xl p-4 border border-purple-100">
                  <p className="font-semibold text-gray-800 mb-1">
                    {user.username}
                  </p>
                  <p className="text-gray-600">{user.address}</p>
                  <p className="text-gray-600 mt-2">{user.phone}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 text-purple-600 font-semibold hover:text-purple-700 transition-colors"
                >
                  Change Address
                </motion.button>
              </motion.div>

              {/* Payment Method */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="backdrop-blur-xl bg-white/60 rounded-3xl p-6 shadow-xl border border-white/20"
              >
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Payment Method
                </h2>
                <div className="space-y-3">
                  {paymentMethods.map((method, index) => {
                    const Icon = method.icon;
                    return (
                      <motion.button
                        key={method.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedPayment(method.name)}
                        className={`w-full p-4 rounded-2xl border-2 transition-all duration-300 ${
                          selectedPayment === method.name
                            ? "border-purple-400 bg-purple-50/50 shadow-lg"
                            : "border-gray-200 bg-white/40 hover:border-purple-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div
                              className={`w-12 h-12 bg-gradient-to-r ${method.color} rounded-xl flex items-center justify-center`}
                            >
                              <Icon className="w-6 h-6 text-white" />
                            </div>
                            <span className="font-semibold text-gray-800">
                              {method.name}
                            </span>
                          </div>
                          <div
                            className={`w-6 h-6 rounded-full border-2 ${
                              selectedPayment === method.name
                                ? "border-purple-600 bg-purple-600"
                                : "border-gray-300"
                            } flex items-center justify-center`}
                          >
                            {selectedPayment === method.name && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-3 h-3 bg-white rounded-full"
                              />
                            )}
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Order Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="lg:col-span-1"
            >
              <div className="backdrop-blur-xl bg-white/60 rounded-3xl p-6 shadow-2xl border border-white/20 sticky top-32">
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Order Details
                </h2>

                {/* Items */}
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <div className="flex-1">
                        <span className="text-gray-700">{item.name}</span>
                        <span className="text-gray-500"> x{item.qty}</span>
                      </div>
                      <span className="font-semibold text-gray-800">
                        ₹{(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="h-px bg-gradient-to-r from-purple-200 via-pink-200 to-orange-200 mb-4" />

                {/* Total */}
                <div className="flex justify-between text-2xl font-bold mb-6">
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Total
                  </span>
                  <span className="text-orange-600">₹{total.toFixed(2)}</span>
                </div>

                {/* Confirm Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConfirmOrder}
                  disabled={isProcessing}
                  className="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden disabled:opacity-50"
                >
                  {isProcessing ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-6 h-6 border-3 border-white border-t-transparent rounded-full mx-auto"
                    />
                  ) : (
                    <>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600"
                        initial={{ x: "100%" }}
                        whileHover={{ x: "0%" }}
                        transition={{ duration: 0.5 }}
                      />
                      <span className="relative z-10">Confirm Order</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
