import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate, useLocation } from 'react-router';
import { CheckCircle, Home, Bike, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

const ConfirmationPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderNumber = location.state?.orderNumber || Math.floor(Math.random() * 10000);

  useEffect(() => {
    // Confetti animation
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 text-center"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-4"
        >
          <CheckCircle className="w-12 h-12 text-emerald-600" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold text-gray-800 mb-3"
        >
          ¡Pedido Confirmado!
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gray-600 mb-5"
        >
          Tu pedido está siendo preparado con mucho cariño
        </motion.p>

        {/* Delivery Info - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-4 mb-5"
        >
          <div className="flex items-center justify-center gap-3 mb-3">
            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Bike className="w-7 h-7 text-emerald-600" />
            </motion.div>
            <div className="text-left">
              <p className="text-xs text-gray-600">Tiempo estimado de entrega</p>
              <p className="text-xl font-bold text-emerald-600">25-35 minutos</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs text-gray-700">
            <div className="flex flex-col items-center gap-1">
              <span className="w-2 h-2 bg-emerald-600 rounded-full"></span>
              <span className="text-center">Recibido</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              <span className="text-center">Preparando</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
              <span className="text-center">En camino</span>
            </div>
          </div>
        </motion.div>

        {/* Order Number - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gray-50 rounded-xl p-3 mb-5"
        >
          <p className="text-xs text-gray-600 mb-0.5">Número de pedido</p>
          <p className="text-xl font-bold text-gray-800">#{orderNumber}</p>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-3"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="w-full bg-gradient-to-r from-emerald-600 to-green-500 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Hacer nuevo pedido
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/orders')}
            className="w-full bg-white border-2 border-emerald-600 text-emerald-600 px-8 py-3.5 rounded-xl font-bold hover:bg-emerald-50 transition-colors flex items-center justify-center gap-2"
          >
            <Star className="w-5 h-5" />
            Ver mis pedidos y calificar
          </motion.button>

          <p className="text-xs text-gray-500 text-center">
            Recibirás un correo con los detalles de tu pedido
          </p>
        </motion.div>

        {/* Thank you message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 text-gray-600 text-sm italic"
        >
          ¡Gracias por tu pedido! 🎉
        </motion.p>
      </motion.div>
    </div>
  );
};

export default ConfirmationPage;