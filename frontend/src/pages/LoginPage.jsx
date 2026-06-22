import { motion } from 'motion/react';
import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';
import axios from 'axios'
import {useUser} from '../contexts/UserContext'
import { useNavigate } from 'react-router-dom';

export function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [focusedField, setFocusedField] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const { setUser,user } = useUser();

  const navigate = useNavigate();


  const floatingShapes = [
    { emoji: '🍕', delay: 0, duration: 20 },
    { emoji: '🍔', delay: 2, duration: 18 },
    { emoji: '🍜', delay: 4, duration: 22 },
    { emoji: '🍰', delay: 1, duration: 19 },
    { emoji: '🍱', delay: 3, duration: 21 },
  ];

    const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    try {
        const response = await axios.post(
        "http://localhost:8080/user/login",
        {email,password},
        { withCredentials: true }
        );
        setUser(response.data);
        navigate("/");
    } catch (error) {
        console.log(error)
        if (error.response) {
      setErrorMessage(error.response?.data || "Login failed");
    } else {
      setErrorMessage("Server not reachable. Please try again.");
    }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-teal-500 via-purple-600 to-pink-600">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0">
        {floatingShapes.map((shape, index) => (
          <motion.div
            key={index}
            className="absolute text-6xl opacity-10"
            initial={{ y: '100vh', x: Math.random() * window.innerWidth }}
            animate={{
              y: '-100vh',
              x: Math.random() * window.innerWidth,
              rotate: 360,
            }}
            transition={{
              duration: shape.duration,
              delay: shape.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {shape.emoji}
          </motion.div>
        ))}
      </div>

      {/* Gradient Waves */}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse' }}
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          backgroundSize: '100% 100%',
        }}
      />

      {/* Additional animated blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute top-0 left-0 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"
      />

      {/* Login Card */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="w-full max-w-md"
        >
          {/* Glass Card */}
          <div className="backdrop-blur-2xl bg-white/10 rounded-3xl p-8 shadow-2xl border border-white/20">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-8"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-yellow-400 to-orange-500 mb-4 shadow-lg shadow-orange-500/50"
              >
                <Sparkles className="w-10 h-10 text-white" />
              </motion.div>
              <h1 className="text-4xl font-bold text-white mb-2">Welcome Back!</h1>
              <p className="text-white/70">Login to continue your food journey</p>
            </motion.div>

            {/* Form */}
            <form onSubmit={handleLogin} className="space-y-6">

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
              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="relative"
              >
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/20 transition-all duration-300 outline-none"
                    placeholder="Email address"
                    required
                  />
                  {focusedField === 'email' && (
                    <motion.div
                      layoutId="input-glow"
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/30 to-pink-500/30 -z-10 blur-xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  )}
                </div>
                <motion.label
                  animate={{
                    y: email || focusedField === 'email' ? -35 : 0,
                    scale: email || focusedField === 'email' ? 0.85 : 1,
                  }}
                  className="absolute left-12 top-4 text-white/70 pointer-events-none transition-all duration-200"
                >
                  {email || focusedField === 'email' ? 'Email Address' : ''}
                </motion.label>
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="relative"
              >
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/50" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/10 border-2 border-white/20 text-white placeholder-white/50 focus:border-white/50 focus:bg-white/20 transition-all duration-300 outline-none"
                    placeholder="Password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                  {focusedField === 'password' && (
                    <motion.div
                      layoutId="input-glow"
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/30 to-pink-500/30 -z-10 blur-xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  )}
                </div>
              </motion.div>

              {/* Forgot Password */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-right"
              >
                <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                  Forgot password?
                </a>
              </motion.div>

              {/* Login Button */}
              <motion.button
                type="submit"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02, boxShadow: '0 20px 40px rgba(255,255,255,0.3)' }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white font-bold text-lg shadow-lg shadow-orange-500/50 hover:shadow-xl hover:shadow-orange-500/70 transition-all duration-300 relative overflow-hidden group"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400"
                  initial={{ x: '100%' }}
                  whileHover={{ x: '0%' }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative z-10">Login</span>
              </motion.button>
            </form>

            {/* Register Link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 text-center"
            >
              <p className="text-white/70">
                Don't have an account?{' '}
                <button
                  onClick={() => navigate('/register')}
                  className="text-yellow-300 hover:text-yellow-200 font-semibold transition-colors"
                >
                  Create account
                </button>
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}