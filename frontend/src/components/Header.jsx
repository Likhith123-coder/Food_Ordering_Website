import { motion } from "motion/react";
import {
  ShoppingCart,
  User,
  Home,
  UtensilsCrossed,
  LogIn,
  LogOut,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "../contexts/CartContext";
import { useUser } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const getCookie = (name) => {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
};


export function Header({ currentPage }) {
  const [hoveredItem, setHoveredItem] = useState(null);
  const [cartCount, setCartCount] = useState();
  const navigate = useNavigate();

  const { cart ,  clearCart } = useCart();
  const { user , setUser } = useUser();

  useEffect(() => {
  const cookieUser = getCookie("user"); 
  console.log(cookieUser,"jvvjgcgh gctcg h")

  if (!cookieUser) {
    setUser(null);
  }
}, [user, setUser]);

  useEffect(() => {
    const count = cart.reduce((total, item) => total + item.qty, 0);
    setCartCount(count);
  }, [cart]);

  console.log(user);

  const logOut = async () => { 
    try {
      const response = await axios.get("http://localhost:8080/user/logout",{withCredentials:true});

    if (response.status === 200 || response.status === 201) {
      clearCart();
      setUser(null);

      localStorage.removeItem("cart");
      localStorage.removeItem("user");
      localStorage.clear();

      navigate("/login");
    }
    } catch (error) {
      console.log(error)
  alert(error.response?.data || "Logout failed");
}

  };

  const navItems = [
    { id: "home", label: "Home", icon: Home, href: "/" },
    { id: "profile", label: "Profile", icon: User, href: "/profile" },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, type: "spring" }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-white/10 border-b border-white/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.05, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3 cursor-pointer"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 10px 30px rgba(168, 85, 247, 0.3)",
                  "0 10px 30px rgba(236, 72, 153, 0.3)",
                  "0 10px 30px rgba(251, 146, 60, 0.3)",
                  "0 10px 30px rgba(168, 85, 247, 0.3)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center"
            >
              <UtensilsCrossed className="w-7 h-7 text-white" />
            </motion.div>
            <motion.span
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{
                backgroundSize: "200% 200%",
              }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent"
            >
              FoodHub
            </motion.span>
          </motion.div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => (
              <motion.a
                key={item.id}
                href={item.href}
                onHoverStart={() => setHoveredItem(item.id)}
                onHoverEnd={() => setHoveredItem(null)}
                className="relative px-6 py-3 rounded-2xl transition-all duration-300"
              >
                <div className="flex items-center space-x-2 relative z-10">
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                {hoveredItem === item.id && (
                  <motion.div
                    layoutId="navbar-hover"
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
                {currentPage === item.id && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30 rounded-2xl"
                    layoutId="navbar-active"
                  />
                )}
              </motion.a>
            ))}
          </nav>

          {/* Right Section - User Info, Cart, and Login/Logout */}
          <div className="flex items-center space-x-3">
            {/* User Greeting */}
            {user && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="hidden lg:flex items-center space-x-2 px-4 py-2 rounded-2xl backdrop-blur-xl bg-white/20 border border-white/30"
              >
                <User className="w-5 h-5 text-purple-600" />
                <span className="font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Hi, {user.username}
                </span>
              </motion.div>
            )}

            {/* Cart Button */}
            <motion.a
              whileHover={{ scale: 1.05 }}
              href="/cart"
              whileTap={{ scale: 0.95 }}
              className="relative p-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 transition-all duration-300"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-7 h-7 bg-yellow-400 text-purple-900 rounded-full flex items-center justify-center text-sm font-bold shadow-lg"
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.a>

            {/* Login/Logout Button */}
            {user ? (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/50 hover:shadow-xl hover:shadow-red-500/70 transition-all duration-300"
                onClick={() => logOut()}
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline font-semibold">Logout</span>
              </motion.button>
            ) : (
              <motion.a
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-purple-600 text-white shadow-lg shadow-teal-500/50 hover:shadow-xl hover:shadow-teal-500/70 transition-all duration-300"
                href="/login"
              >
                <LogIn className="w-5 h-5" />
                <span className="hidden sm:inline font-semibold">Login</span>
              </motion.a>
            )}
          </div>
        </div>
      </div>
    </motion.header>
  );
}
