import React from 'react';
import { UtensilsCrossed, MapPin, Receipt } from 'lucide-react';
import { motion } from 'motion/react';
import { useLocation, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orders } = useCart();

  const getStepNumber = () => {
    if (location.pathname === '/') return 1;
    if (location.pathname.startsWith('/menu')) return 2;
    if (location.pathname === '/checkout') return 3;
    if (location.pathname === '/confirmation') return 3;
    return 1;
  };

  const stepNumber = getStepNumber();

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 text-white shadow-xl sticky top-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center gap-3 mb-4">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="bg-white/20 backdrop-blur-sm p-2 rounded-xl"
          >
            <UtensilsCrossed className="w-7 h-7" />
          </motion.div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold tracking-tight">Mando's Food</h1>
            <div className="flex items-center gap-1 text-emerald-50 text-sm">
              <MapPin className="w-3 h-3" />
              <span>Entrega en 25-35 min</span>
            </div>
          </div>
          {/* Orders Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/orders')}
            className="relative bg-white/20 backdrop-blur-sm p-2.5 rounded-xl hover:bg-white/30 transition-colors"
          >
            <Receipt className="w-6 h-6" />
            {orders.length > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-1 -right-1 bg-red-500 text-white min-w-[1.25rem] h-5 px-1 rounded-full flex items-center justify-center text-xs font-bold"
              >
                {orders.length}
              </motion.div>
            )}
          </motion.button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2">
          {[
            { num: 1, label: 'Local' },
            { num: 2, label: 'Menú' },
            { num: 3, label: 'Confirmar' },
          ].map((step, idx) => (
            <React.Fragment key={step.num}>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="flex-1"
              >
                <div
                  onClick={step.num === 1 ? () => navigate('/') : undefined}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    stepNumber >= step.num
                      ? 'bg-white text-emerald-600 shadow-lg scale-105'
                      : 'bg-white/10 text-white/60'
                  } ${step.num === 1 ? 'cursor-pointer hover:scale-110' : ''}`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                        stepNumber >= step.num ? 'bg-emerald-600 text-white' : 'bg-white/20'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="hidden sm:inline">{step.label}</span>
                  </div>
                </div>
              </motion.div>
              {idx < 2 && (
                <div
                  className={`h-0.5 w-4 transition-colors duration-300 ${
                    stepNumber > step.num ? 'bg-white' : 'bg-white/20'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </motion.header>
  );
};