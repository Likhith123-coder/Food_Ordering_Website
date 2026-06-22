import { motion } from 'motion/react';
import { useState } from 'react';
import axios from 'axios'
import { User, Mail, Lock, Eye, EyeOff, Phone,MapPin, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function RegisterPage({ onNavigate }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone:'',
    confirmPassword: '',
    address:'',
  });
  const [focusedField, setFocusedField] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match");
      return;
    }

    try {
      const payload = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        phone: Number(formData.phone),
        address: formData.address,
      };

      const response = await axios.post(
        "http://localhost:8080/user/register",
        payload,
        { withCredentials: true }
      );

      navigate("/login");
    } catch (error) {
      console.log(error);
      if (error.response) {
        setErrorMessage(error.response?.data || "Registration failed");
      } else {
        setErrorMessage("Server not reachable. Please try again.");
      }
    }
  };



  const passwordStrength = formData.password.length > 0
    ? formData.password.length < 6
      ? 'weak'
      : formData.password.length < 10
      ? 'medium'
      : 'strong'
    : null;

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-teal-500 via-purple-600 to-pink-600">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 30, repeat: Infinity }}
          className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="w-full max-w-lg"
        >
          <div className="backdrop-blur-2xl bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center mb-8"
            >
              <h1 className="text-4xl font-bold text-white mb-2">Join FoodHub!</h1>
              <p className="text-white/70">Create your account and start ordering</p>
            </motion.div>

            <form onSubmit={handleSubmit} className="space-y-5">

                {/* Error Message */}
{errorMessage && (
  <motion.div
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="w-full p-3 rounded-xl bg-red-500/20 border border-red-500/40 text-red-200 text-sm text-center"
  >
    {errorMessage}
  </motion.div>
)}


              {/* Name Field */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="relative"
              >
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 z-10" />
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  onFocus={() => setFocusedField('username')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/20 transition-all duration-300 outline-none"
                  placeholder="Username"
                  required
                />
              </motion.div>

              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="relative"
              >
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 z-10" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/20 transition-all duration-300 outline-none"
                  placeholder="Email address"
                  required
                />
              </motion.div>


              {/* Phone Field */}
            <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="relative"
            >
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 z-10" />
            <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
                }
                onFocus={() => setFocusedField("phone")}
                onBlur={() => setFocusedField(null)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/20 transition-all duration-300 outline-none"
                placeholder="Phone number"
                required
            />
            </motion.div>

            {/* Address Field */}
            <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="relative"
            >
            <MapPin className="absolute left-4 top-5 w-5 h-5 text-white/50 z-10" />
            <textarea
                value={formData.address}
                onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
                }
                onFocus={() => setFocusedField("address")}
                onBlur={() => setFocusedField(null)}
                rows={3}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/20 transition-all duration-300 outline-none resize-none"
                placeholder="Delivery address"
                required
            />
            </motion.div>



              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="relative"
              >
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 z-10" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/20 transition-all duration-300 outline-none"
                  placeholder="Password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-10"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {/* Password Strength Indicator */}
                {passwordStrength && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -bottom-6 left-0 right-0 flex space-x-1"
                  >
                    {['weak', 'medium', 'strong'].map((level, index) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                          passwordStrength === 'weak' && index === 0
                            ? 'bg-red-500'
                            : passwordStrength === 'medium' && index <= 1
                            ? 'bg-yellow-500'
                            : passwordStrength === 'strong'
                            ? 'bg-green-500'
                            : 'bg-white/20'
                        }`}
                      />
                    ))}
                  </motion.div>
                )}
              </motion.div>

              {/* Confirm Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="relative mt-8"
              >
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50 z-10" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  onFocus={() => setFocusedField('confirmPassword')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/20 transition-all duration-300 outline-none"
                  placeholder="Confirm password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-10"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {formData.confirmPassword && formData.password === formData.confirmPassword && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-12 top-1/2 -translate-y-1/2"
                  >
                    <Check className="w-5 h-5 text-green-400" />
                  </motion.div>
                )}
              </motion.div>

              {/* Register Button */}
              <motion.button
                type="submit"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-400 via-purple-500 to-pink-500 text-white font-bold text-lg shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/70 transition-all duration-300 relative overflow-hidden group mt-6"
              >
                <motion.div
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                />
                <span className="relative z-10">Create Account</span>
              </motion.button>
            </form>

            {/* Login Link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="mt-6 text-center"
            >
              <p className="text-white/70">
                Already have an account?{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-teal-300 hover:text-teal-200 font-semibold transition-colors"
                >
                  Login here
                </button>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
