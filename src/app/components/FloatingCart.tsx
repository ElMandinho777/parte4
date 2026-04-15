import React from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useNavigate, useLocation } from 'react-router';

export const FloatingCart: React.FC = () => {
  const { items, totalItems, subtotal } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const isCheckoutPage = location.pathname === '/checkout';
  const isConfirmationPage = location.pathname === '/confirmation';

  if (totalItems === 0 || isCheckoutPage || isConfirmationPage) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md"
      >
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/checkout')}
          className="w-full bg-gradient-to-r from-emerald-600 to-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center justify-between group relative"
        >
          {/* Animated background shimmer */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent overflow-hidden rounded-2xl"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />

          <div className="flex items-center gap-3 relative z-10">
            <motion.div
              animate={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
              className="bg-white/20 p-2 rounded-xl"
            >
              <ShoppingBag className="w-5 h-5" />
            </motion.div>
            <div className="text-left">
              <div className="font-bold text-lg">{totalItems} artículo{totalItems !== 1 ? 's' : ''}</div>
              <div className="text-xs text-emerald-50">Ver carrito</div>
            </div>
          </div>

          <div className="relative z-10">
            <div className="font-bold text-xl">{subtotal.toFixed(2)}</div>
          </div>

          {/* Badge animado */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-2 -right-2 bg-red-500 text-white min-w-[2rem] h-8 px-2 rounded-full flex items-center justify-center text-sm font-bold shadow-lg"
          >
            {totalItems}
          </motion.div>
        </motion.button>
      </motion.div>
    </AnimatePresence>
  );
};