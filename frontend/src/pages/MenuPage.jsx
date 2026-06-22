import { motion, AnimatePresence } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import {
  Star,
  Clock,
  Plus,
  Minus,
  ShoppingCart,
  ArrowLeft,
} from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../contexts/CartContext";
import { getMenuDisplayItem } from "../utils/imagePaths";

const menuCategories = [
  "All",
  "APPETIZERS",
  "MAIN_COURSE",
  "DESSERTS",
  "BEVERAGES",
];

export function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCartPulse, setShowCartPulse] = useState(false);
  const [menuItems, setMenuItems] = useState([]);

  const location = useLocation();
  const navigate = useNavigate();
  const restaurantId = location.state?.restaurantId;
  const restaurant = location.state?.restaurant;

  const { addToCart, removeFromCart, cart } = useCart();

  useEffect(() => {
    const getMenu = async () => {
      const response = await axios.get(
        `http://localhost:8080/menu/${restaurantId}`,
      );
      setMenuItems(response.data);
    };
    getMenu();
  }, [restaurantId]);

  const filteredItems =
    selectedCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === selectedCategory);

  const displayItems = filteredItems.map(getMenuDisplayItem);

  /* -------- CART DERIVED DATA (NO UI CHANGE) -------- */

  const cartMap = useMemo(
    () => Object.fromEntries(cart.map((item) => [item.id, item])),
    [cart],
  );

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const totalPrice = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.qty,
    0,
  );

  const restaurantData = restaurant || {
    name: "Pizza Paradise",
    rating: 4.8,
    deliveryTime: "25-30 min",
    cuisineType: "Italian",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header currentPage="menu" />

      {/* Restaurant Banner */}
      <section className="relative pt-20 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative h-80 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 overflow-hidden"
        >
          {/* Animated background patterns */}
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-0 right-0 w-96 h-96 bg-teal-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 60, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-400/20 rounded-full blur-3xl"
          />

          {/* Overlay Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate("/")}
              className="absolute top-8 left-8 p-3 bg-white/20 backdrop-blur-xl rounded-2xl text-white hover:bg-white/30 transition-all duration-300"
            >
              <ArrowLeft className="w-6 h-6" />
            </motion.button>

            <div className="text-white">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl font-bold mb-4"
              >
                {restaurantData.name}
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center gap-6 text-lg"
              >
                <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-xl px-4 py-2 rounded-xl">
                  <Star className="w-5 h-5 fill-yellow-300 text-yellow-300" />
                  <span>{restaurantData.rating}</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-xl px-4 py-2 rounded-xl">
                  <Clock className="w-5 h-5" />
                  <span>{restaurantData.deliveryTime}</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-xl px-4 py-2 rounded-xl">
                  <span className="font-semibold">
                    {restaurantData.cuisineType}
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="sticky top-20 z-40 backdrop-blur-xl bg-white/80 border-b border-purple-100 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto py-4 space-x-2 scrollbar-hide">
            {menuCategories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`relative px-6 py-3 rounded-2xl font-semibold whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? "text-white"
                    : "text-gray-700 hover:bg-purple-100"
                }`}
              >
                {selectedCategory === category && (
                  <motion.div
                    layoutId="category-bg"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {displayItems.map((item, index) => (
                <motion.div
                  key={item.menuId}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="group backdrop-blur-xl bg-white/60 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/20"
                >
                  <div className="flex">
                    {/* Image */}
                    <div className="w-1/3 relative overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                        src={item.image}
                        alt={item.itemName}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                          {item.itemName}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">
                          {item.description}
                        </p>
                        <div className="text-2xl font-bold text-orange-600">
                          ₹{item.price.toFixed(2)}
                        </div>
                      </div>

                      {/* Add to Cart Button */}
                      <div className="mt-4">
                        {!cartMap[item.menuId] ? (
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() =>
                              addToCart({
                                id: item.menuId,
                                restaurantId: restaurantId,
                                name: item.itemName,
                                description: item.description,
                                price: item.price,
                                image: item.image,
                              })
                            }
                            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                          >
                            <Plus className="w-5 h-5" />
                            <span>Add to Cart</span>
                          </motion.button>
                        ) : (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="flex items-center justify-between bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-2"
                          >
                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeFromCart(item.menuId)}
                              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white transition-colors"
                            >
                              <Minus className="w-5 h-5" />
                            </motion.button>

                            <span className="text-white font-bold">
                              {cartMap[item.menuId].qty}
                            </span>

                            <motion.button
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() =>
                                addToCart({
                                  id: item.menuId,
                                  restaurantId: restaurantId,
                                  name: item.itemName,
                                  description: item.description,
                                  price: item.price,
                                  image: item.image,
                                })
                              }
                              className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white transition-colors"
                            >
                              <Plus className="w-5 h-5" />
                            </motion.button>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Sticky Cart Button */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
          >
            <motion.button
              animate={showCartPulse ? { scale: [1, 1.1, 1] } : {}}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() =>
                navigate("/cart", {
                  state: {
                    restaurantId,
                    restaurant: { ...restaurant },
                  },
                })
              }
              className="px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white rounded-full shadow-2xl shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 flex items-center space-x-4"
            >
              <ShoppingCart className="w-6 h-6" />
              <div className="flex items-center space-x-6">
                <span className="font-bold text-lg">{totalItems} items</span>
                <div className="w-px h-6 bg-white/30" />
                <span className="font-bold text-lg">
                  ₹{totalPrice.toFixed(2)}
                </span>
              </div>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
