import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Check, Home, Package } from 'lucide-react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

export function ThankYouPage({ onNavigate }) {
  const [confettiPieces, setConfettiPieces] = useState([]);
  const navigate=useNavigate();

  useEffect(() => {
    // Generate confetti pieces
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      rotation: Math.random() * 360,
      color: ['#a855f7', '#ec4899', '#f97316', '#eab308', '#06b6d4'][Math.floor(Math.random() * 5)],
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
    }));
    setConfettiPieces(pieces);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-400/20 rounded-full blur-3xl"
        />
      </div>

      {/* Confetti */}
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute w-3 h-3 rounded-sm"
          style={{
            backgroundColor: piece.color,
            left: piece.x,
            top: -20,
          }}
          initial={{ y: -20, opacity: 1, rotate: 0 }}
          animate={{
            y: window.innerHeight + 20,
            opacity: [1, 1, 0],
            rotate: piece.rotation,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeIn',
          }}
        />
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        {/* Success Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            {/* Outer Ring */}
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-40 h-40 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center"
            >
              {/* Middle Ring */}
              <motion.div
                initial={{ scale: 0, rotate: 180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="w-32 h-32 rounded-full bg-white/30 flex items-center justify-center"
              >
                {/* Inner Circle with Check */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: 'spring', stiffness: 300 }}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-2xl"
                >
                  <motion.div
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                  >
                    <Check className="w-14 h-14 text-white" strokeWidth={3} />
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Pulsing Rings */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 rounded-full border-4 border-white/40"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 1.5 + i * 0.3, opacity: 0 }}
                transition={{
                  delay: 1 + i * 0.3,
                  duration: 1.5,
                  repeat: Infinity,
                  repeatDelay: 0.5,
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.3, type: 'spring' }}
            className="text-6xl font-bold text-white mb-4"
          >
            Order Confirmed! 🎉
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-2xl text-white/90 mb-2"
          >
            Thank you for your order!
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7 }}
            className="text-lg text-white/80 mb-8"
          >
            Your delicious food is being prepared and will be delivered soon.
          </motion.p>

          {/* Order Number */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.9 }}
            className="inline-block backdrop-blur-xl bg-white/20 rounded-2xl px-8 py-4 mb-12 border border-white/30"
          >
            <p className="text-white/70 text-sm mb-1">Order Number</p>
            <p className="text-3xl font-bold text-white">OrderId : </p>
          </motion.div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="px-8 py-4 bg-white text-purple-600 rounded-2xl font-bold text-lg hover:bg-white/90 transition-all duration-300 flex items-center justify-center space-x-3 shadow-xl"
          >
            <Home className="w-6 h-6" />
            <span>Back to Home</span>
          </motion.button>
        </motion.div>

        {/* Floating Food Emojis */}
        {['🍕', '🍔', '🍜', '🍰', '🍱'].map((emoji, index) => (
          <motion.div
            key={index}
            className="absolute text-6xl opacity-20"
            style={{
              left: `${20 + index * 15}%`,
              top: `${30 + (index % 2) * 40}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3 + index,
              repeat: Infinity,
              delay: index * 0.2,
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      {/* Sparkles Effect */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}
