import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../contexts/CartContext";
import { getMenuImage } from "../utils/imagePaths";

export function CartPage() {
  const { cart, addToCart, removeFromCart, clearCart, removeItemCompletely } =
    useCart();

  const navigate = useNavigate();

  const location = useLocation();

  const restaurantId = location.state?.restaurantId;
  const restaurant = location.state?.restaurant;

  const updateQuantity = (item, change) => {
    if (change > 0) {
      addToCart({
        id: item.id, // ✅ cart item id
        restaurantId: item.restaurantId, // ✅ from cart
        name: item.name,
        price: item.price,
        image: item.image,
      });
    } else {
      removeFromCart(item.id);
    }
  };

  const subtotal = cart.reduce((sum, item) => {
    const price = Number(item.price);
    const qty = Number(item.qty);

    if (Number.isNaN(price) || Number.isNaN(qty)) return sum;

    return sum + price * qty;
  }, 0);

  const deliveryFee = 0;
  const tax = 0;
  const total = subtotal + deliveryFee + tax;

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleMenuNavigation = () => {
    if (!restaurantId) {
      navigate("/");
      return;
    }

    navigate("/menu", {
      state: {
        restaurantId,
        restaurant: { ...restaurant },
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header currentPage="cart" />

      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/4 right-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-1/4 left-0 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleMenuNavigation}
                className="p-3 bg-white/60 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <ArrowLeft className="w-6 h-6 text-purple-600" />
              </motion.button>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Your Cart
              </h1>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 bg-white/60 backdrop-blur-xl rounded-2xl">
              <ShoppingBag className="w-5 h-5 text-purple-600" />
              <span className="font-semibold text-gray-700">
                {cartCount} items
              </span>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <AnimatePresence>
                {cartCount === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="backdrop-blur-xl bg-white/60 rounded-3xl p-12 text-center shadow-xl border border-white/20"
                  >
                    <ShoppingBag className="w-24 h-24 mx-auto mb-4 text-purple-300" />
                    <h2 className="text-2xl font-bold text-gray-700 mb-2">
                      Your cart is empty
                    </h2>
                    <p className="text-gray-500 mb-6">
                      Add some delicious items to get started!
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate("/")}
                      className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Browse Restaurants
                    </motion.button>
                  </motion.div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ delay: index * 0.1 }}
                        layout
                        className="backdrop-blur-xl bg-white/60 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20"
                      >
                        <div className="flex items-center p-4">
                          {/* Image */}
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0"
                          >
                            <img
                              src={getMenuImage(item)}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </motion.div>

                          {/* Details */}
                          <div className="flex-1 ml-4">
                            <h3 className="text-lg font-bold text-gray-800 mb-1">
                              {item.name}
                            </h3>
                            <p className="text-sm text-gray-500 mb-2">
                              {item.description}
                            </p>
                            <div className="text-xl font-bold text-orange-600">
                              ₹{item.price.toFixed(2)}
                            </div>
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center space-x-3 ml-4">
                            <div className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-1">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => updateQuantity(item, -1)}
                                className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </motion.button>
                              <span className="text-white font-bold w-8 text-center">
                                {item.qty}
                              </span>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => updateQuantity(item, 1)}
                                className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </motion.button>
                            </div>

                            {/* Remove Button */}
                            <motion.button
                              whileHover={{ scale: 1.1, rotate: 10 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeItemCompletely(item.id)}
                              className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors group"
                            >
                              <Trash2 className="w-5 h-5 text-red-600 group-hover:text-red-700" />
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Order Summary */}
            {cartCount > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="lg:col-span-1"
              >
                <div className="backdrop-blur-xl bg-white/60 rounded-3xl p-6 shadow-2xl border border-white/20 sticky top-32">
                  <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Order Summary
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-700">
                      <span>Subtotal</span>
                      <span className="font-semibold">
                        ₹{subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Delivery Fee</span>
                      <span className="font-semibold">
                        ₹{deliveryFee.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-gray-700">
                      <span>Tax</span>
                      <span className="font-semibold">₹{tax.toFixed(2)}</span>
                    </div>
                    <div className="h-px bg-gradient-to-r from-purple-200 via-pink-200 to-orange-200" />
                    <div className="flex justify-between text-xl font-bold">
                      <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        Total
                      </span>
                      <span className="text-orange-600">
                        ₹{total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => navigate("/order-summary")}
                    className="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600"
                      initial={{ x: "100%" }}
                      whileHover={{ x: "0%" }}
                      transition={{ duration: 0.5 }}
                    />
                    <span className="relative z-10">Proceed to Checkout</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() =>
                      navigate("/menu", {
                        state: {
                          restaurantId,
                          restaurant: { ...restaurant },
                        },
                      })
                    }
                    className="w-full mt-3 py-3 bg-white/40 backdrop-blur-xl text-gray-700 rounded-2xl font-semibold border border-purple-200 hover:border-purple-300 hover:bg-white/60 transition-all duration-300"
                  >
                    Add More Items
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
