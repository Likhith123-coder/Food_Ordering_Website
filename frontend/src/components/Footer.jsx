import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const socialIcons = [
    { Icon: Facebook, href: '#', color: 'from-blue-500 to-blue-600' },
    { Icon: Twitter, href: '#', color: 'from-sky-500 to-sky-600' },
    { Icon: Instagram, href: '#', color: 'from-pink-500 to-purple-600' },
  ];

  return (
    <footer className="relative mt-20 bg-gradient-to-br from-purple-900/90 via-pink-900/90 to-orange-900/90 backdrop-blur-xl border-t border-white/10">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -bottom-1/2 -right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">FoodHub</h3>
            <p className="text-white/70 mb-4">
              Delicious food from multiple restaurants, delivered to your doorstep in minutes.
            </p>
            <div className="flex space-x-3">
              {socialIcons.map(({ Icon, href, color }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['About Us', 'Restaurants', 'Contact', 'Privacy Policy'].map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="text-white/70 hover:text-white transition-colors cursor-pointer"
                >
                  {link}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-white/70">
                <MapPin className="w-5 h-5" />
                <span>123 Food Street, Gourmet City</span>
              </div>
              <div className="flex items-center space-x-3 text-white/70">
                <Phone className="w-5 h-5" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-white/70">
                <Mail className="w-5 h-5" />
                <span>hello@foodhub.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 text-center text-white/60">
          <p>© 2026 FoodHub. All rights reserved. Made with ❤️ for food lovers.</p>
        </div>
      </div>
    </footer>
  );
}
