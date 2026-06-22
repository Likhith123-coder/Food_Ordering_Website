import { motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit2,
  Package,
  ChevronDown,
  ChevronUp,
  Save,
  X,
  Coins,
} from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { useUser } from "../contexts/UserContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const getCookie = (name) => {
  return document.cookie
    .split("; ")
    .find((row) => row.startsWith(name + "="))
    ?.split("=")[1];
};

export function ProfilePage() {
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [mockOrders, setMockOrders] = useState([]);
  const { user, setUser } = useUser();
  
  const navigate = useNavigate();

  useEffect(() => {
      const cookieUser = getCookie("user");
      const isAuthenticated = Boolean(user) || Boolean(cookieUser);
  
      if (!isAuthenticated) {
        navigate("/login", { replace: true });
      }
    }, [user, navigate]);
  
    if (!user) {
      return null;
    }

  const [formData, setFormData] = useState({
    name: user?.username || "John Doe",
    email: user?.email || "john.doe@example.com",
    phone: user?.phone || "+1 (555) 123-4567",
    address: user?.address || "123 Food Street, Gourmet City, GC 12345",
  });

  useEffect(() => {
    setFormData({
      name: user?.username || "John Doe",
      email: user?.email || "john.doe@example.com",
      phone: user?.phone || "+1 (555) 123-4567",
      address: user?.address || "123 Food Street, Gourmet City, GC 12345",
    });
  }, [user]);

  useEffect(() => {
    if (!user?.userId) return;

    const fetchOrders = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/orders/getOrders/${user.userId}`,
          { withCredentials: true },
        );

        if (response.status === 200) {
          console.log(response.data);
          setMockOrders(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      }
    };

    fetchOrders();
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.username || "John Doe",
      email: user?.email || "john.doe@example.com",
      phone: user?.phone || "+1 (555) 123-4567",
      address: user?.address || "123 Food Street, Gourmet City, GC 12345",
    });
    setIsEditing(false);
  };

  const updateUser = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8080/user/update",
        {
          userId: user.userId,
          username: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
        },
        { withCredentials: true },
      );

      if (response.status === 200) {
        console.log(response.data, "Rrcekbkj");
        setUser(response.data);
        localStorage.setItem("user", JSON.stringify(response.data));
        alert("Profile updated successfully");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Update failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header currentPage="profile" />

      {/* Animated Background Shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -top-1/2 -right-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -bottom-1/2 -left-1/4 w-96 h-96 bg-pink-400/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative pt-32 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="backdrop-blur-xl bg-white/60 rounded-3xl shadow-2xl border border-white/20 p-8 mb-8"
          >
            {/* Header with Icon and Edit Button */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center space-x-4">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 flex items-center justify-center shadow-xl"
                >
                  <User className="w-10 h-10 text-white" />
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
                >
                  My Profile
                </motion.h1>
              </div>

              {!isEditing ? (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsEditing(true)}
                  className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Edit2 className="w-5 h-5" />
                  <span>Edit Profile</span>
                </motion.button>
              ) : (
                <div className="flex items-center space-x-3">
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCancel}
                    className="flex items-center space-x-2 px-6 py-3 bg-gray-400 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <X className="w-5 h-5" />
                    <span>Cancel</span>
                  </motion.button>
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Save className="w-5 h-5" />
                    <span>Save Changes</span>
                  </motion.button>
                </div>
              )}
            </div>

            {/* Profile Fields */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {/* Username */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-600">
                  <User className="w-4 h-4" />
                  <span>Username</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none bg-white/50 backdrop-blur-sm transition-all duration-300"
                  />
                ) : (
                  <div className="px-4 py-3 rounded-xl bg-white/40 backdrop-blur-sm border border-white/40">
                    <p className="text-gray-800 font-medium">{formData.name}</p>
                  </div>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span>Email Address</span>
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none bg-white/50 backdrop-blur-sm transition-all duration-300"
                  />
                ) : (
                  <div className="px-4 py-3 rounded-xl bg-white/40 backdrop-blur-sm border border-white/40">
                    <p className="text-gray-800 font-medium">
                      {formData.email}
                    </p>
                  </div>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span>Phone Number</span>
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none bg-white/50 backdrop-blur-sm transition-all duration-300"
                  />
                ) : (
                  <div className="px-4 py-3 rounded-xl bg-white/40 backdrop-blur-sm border border-white/40">
                    <p className="text-gray-800 font-medium">
                      {formData.phone}
                    </p>
                  </div>
                )}
              </div>

              {/* Delivery Address */}
              <div className="space-y-2">
                <label className="flex items-center space-x-2 text-sm font-semibold text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>Delivery Address</span>
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none bg-white/50 backdrop-blur-sm transition-all duration-300"
                  />
                ) : (
                  <div className="px-4 py-3 rounded-xl bg-white/40 backdrop-blur-sm border border-white/40">
                    <p className="text-gray-800 font-medium">
                      {formData.address}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Order History */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="backdrop-blur-xl bg-white/60 rounded-3xl shadow-2xl border border-white/20 p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Package className="w-8 h-8 text-purple-600" />
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Order History
              </h2>
            </div>

            <div className="space-y-4">
              {mockOrders.map((order, index) => (
                <motion.div
                  key={order.orderId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="backdrop-blur-xl bg-white/40 rounded-2xl p-6 border border-white/20 hover:shadow-lg transition-all duration-300"
                >
                  <div
                    className="flex items-center justify-between cursor-pointer"
                    onClick={() =>
                      setExpandedOrder(
                        expandedOrder === order.orderId ? null : order.orderId,
                      )
                    }
                  >
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-800">
                          {order.restaurant.name}
                        </h3>
                        <span className="px-4 py-1 bg-gradient-to-r from-green-400 to-green-600 text-white rounded-full text-sm font-semibold">
                          {order.status}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-gray-600">
                        <span className="text-sm">{order.orderDate}</span>
                        <span className="font-bold text-orange-600 text-lg">
                          ₹{order.totalAmount.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedOrder === order.id ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="ml-4"
                    >
                      {expandedOrder === order.orderId ? (
                        <ChevronUp className="w-6 h-6 text-purple-600" />
                      ) : (
                        <ChevronDown className="w-6 h-6 text-purple-600" />
                      )}
                    </motion.div>
                  </div>

                  {/* Expanded Content */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: expandedOrder === order.orderId ? "auto" : 0,
                      opacity: expandedOrder === order.orderId ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <h4 className="font-semibold mb-2 text-gray-700">
                        Items:
                      </h4>
                      <ul className="space-y-1">
                        <ul className="space-y-1">
                          {order.orderItems?.map((item) => (
                            <li
                              key={item.orderItemId}
                              className="text-gray-600 flex items-center space-x-2"
                            >
                              <div className="w-2 h-2 bg-purple-400 rounded-full" />
                              <span>
                                {item.menu.itemName} ×{" "}
                                {item.menu?.price
                                  ? item.totalAmount / item.menu.price
                                  : 0}{" "}
                                — ₹{item.totalAmount}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </ul>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
