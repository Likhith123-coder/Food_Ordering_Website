import { motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  Search,
  Star,
  Clock,
  MapPin,
  Filter,
  ChevronRight,
} from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { getRestaurantImage } from "../utils/imagePaths";

const categories = [
  "All",
  "VEG",
  "NON_VEG",
  "CAFE",
  "BAKERY",
  "FAST_FOOD",
  "CHINESE",
  "DESSERT",
];

const normalizeFilterValue = (value = "") =>
  String(value).trim().toUpperCase().replace(/[\s-]+/g, "_");

export function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [restaurants, setRestaurants] = useState([]);
  const [isLoadingRestaurants, setIsLoadingRestaurants] = useState(true);
  const [restaurantError, setRestaurantError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const getRestaurants = async () => {
      try {
        const response = await axios.get(
          "http://localhost:8080/restaurant/getAll",
        );
        setRestaurants(Array.isArray(response.data) ? response.data : []);
        setRestaurantError("");
      } catch (error) {
        setRestaurantError("Unable to load restaurants. Please try again.");
        setRestaurants([]);
      } finally {
        setIsLoadingRestaurants(false);
      }
    };
    getRestaurants();
  }, []);

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const query = searchQuery.trim().toLowerCase();
    const restaurantName = restaurant.name?.toLowerCase() || "";
    const cuisineType = restaurant.cuisineType?.toLowerCase() || "";
    const restaurantCategory = normalizeFilterValue(restaurant.category);
    const selectedFilter = normalizeFilterValue(selectedCategory);

    const matchesSearch =
      !query ||
      restaurantName.includes(query) ||
      cuisineType.includes(query) ||
      restaurantCategory.toLowerCase().includes(query);
    const matchesCategory =
      selectedCategory === "All" ||
      restaurantCategory === selectedFilter ||
      cuisineType.includes(selectedCategory.toLowerCase().replace("_", " "));

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header currentPage="home" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-0 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              rotate: [90, 0, 90],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 18, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 w-96 h-96 bg-teal-400/15 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              x: [0, -80, 0],
              y: [0, 60, 0],
            }}
            transition={{ duration: 22, repeat: Infinity }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-400/15 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              rotate: [0, -90, 0],
            }}
            transition={{ duration: 16, repeat: Infinity }}
            className="absolute top-1/3 right-1/3 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-6xl md:text-7xl font-bold mb-6"
            >
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                Delicious Food
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                Delivered Fast
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 mb-8"
            >
              Order from your favorite restaurants and get it delivered to your
              doorstep
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <motion.div
                animate={{ width: isSearchExpanded ? "100%" : "90%" }}
                className="relative mx-auto"
              >
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-purple-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchExpanded(true)}
                  onBlur={() => setIsSearchExpanded(false)}
                  placeholder="Search for restaurants or cuisines..."
                  className="w-full pl-16 pr-6 py-5 rounded-3xl bg-white shadow-lg shadow-purple-500/10 border-2 border-purple-200 focus:border-purple-400 focus:shadow-xl focus:shadow-purple-500/20 transition-all duration-300 outline-none text-lg"
                />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
                    Search
                  </button>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-8 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30"
                    : "bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Restaurants Grid */}
      <section className="relative pb-20 min-h-[28rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoadingRestaurants ? (
            <div className="text-center text-gray-600 py-16">
              Loading restaurants...
            </div>
          ) : restaurantError ? (
            <div className="text-center text-red-600 py-16">
              {restaurantError}
            </div>
          ) : filteredRestaurants.length === 0 ? (
            <div className="text-center text-gray-600 py-16">
              No restaurants found for this filter.
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredRestaurants.map((restaurant, index) => (
                <motion.div
                  key={restaurant.restaurantId}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  onClick={() =>
                    navigate("/menu", {
                      state: {
                        restaurantId: restaurant.restaurantId,
                        restaurant: { ...restaurant }, // spread is IMPORTANT
                      },
                    })
                  }
                  className="group cursor-pointer"
                >
                  <div className="relative backdrop-blur-xl bg-white/60 rounded-3xl overflow-hidden shadow-lg shadow-purple-500/10 border border-white/20 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500">
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.5 }}
                        src={getRestaurantImage(restaurant)}
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                      />
                      {/* Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                      {/* Rating Badge */}
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.08 }}
                        className="absolute top-4 right-4 px-3 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center space-x-1 shadow-lg"
                      >
                        <Star className="w-4 h-4 text-white fill-white" />
                        <span className="text-white font-bold">
                          {restaurant.rating}
                        </span>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {restaurant.name}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {restaurant.cuisineType}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">
                            {restaurant.deliveryTime}
                          </span>
                        </div>

                        <motion.div
                          whileHover={{ x: 5 }}
                          className="flex items-center space-x-2 text-purple-600 font-semibold"
                        >
                          <span>View Menu</span>
                          <ChevronRight className="w-5 h-5" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Glow Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)",
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
