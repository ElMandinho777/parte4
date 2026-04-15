import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getRestaurantById } from '../data';

const CheckoutPage: React.FC = () => {
  const { items, updateQuantity, removeItem, subtotal, clearCart, addOrder } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-white rounded-2xl shadow-xl p-12"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6"
          >
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </motion.div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">Tu carrito está vacío</h2>
          <p className="text-gray-600 mb-6">¡Explora nuestros restaurantes y añade deliciosos platos!</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-8 py-3 rounded-xl font-medium shadow-lg"
          >
            Ver restaurantes
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const restaurant = getRestaurantById(items[0].dish.restaurantId);
  const deliveryFee = restaurant?.deliveryFee || 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      // Save order to history
      const orderNumber = Math.floor(Math.random() * 10000);
      addOrder({
        orderNumber,
        items: [...items],
        subtotal,
        deliveryFee,
        total,
        restaurant: restaurant!,
        status: 'in-progress',
      });
      clearCart();
      navigate('/confirmation', { state: { orderNumber } });
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back Button - Sticky */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate(-1)}
        className="sticky top-20 z-40 flex items-center gap-2 mb-6 font-bold transition-all bg-gradient-to-r from-emerald-600 to-green-500 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl w-fit"
      >
        <ArrowLeft className="w-5 h-5" />
        Seguir comprando
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Tu Pedido</h1>
        <p className="text-gray-600">Revisa tu pedido antes de confirmar</p>
        {restaurant && (
          <p className="text-emerald-600 font-medium mt-2">📍 {restaurant.name}</p>
        )}
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items List */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <CartItemCard
                key={item.dish.id}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6 sticky top-24"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Resumen</h3>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Envío</span>
                <span className="font-medium">${deliveryFee.toFixed(2)}</span>
              </div>
              <div className="h-px bg-gray-200" />
              <div className="flex justify-between text-lg font-bold text-gray-800">
                <span>Total</span>
                <span className="text-emerald-600">${total.toFixed(2)}</span>
              </div>
            </div>

            <motion.button
              whileHover={!isProcessing ? { scale: 1.02 } : {}}
              whileTap={!isProcessing ? { scale: 0.98 } : {}}
              onClick={handleCheckout}
              disabled={isProcessing}
              className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all ${
                !isProcessing
                  ? 'bg-gradient-to-r from-emerald-600 to-green-500 hover:shadow-xl'
                  : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {isProcessing ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="inline-block w-6 h-6 border-3 border-white border-t-transparent rounded-full"
                />
              ) : (
                'Confirmar pedido'
              )}
            </motion.button>

            <p className="text-xs text-gray-500 text-center mt-4">
              Tiempo estimado: {restaurant?.deliveryTime} min
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

interface CartItemCardProps {
  item: { dish: any; quantity: number };
  onUpdateQuantity: (dishId: string, quantity: number) => void;
  onRemove: (dishId: string) => void;
}

const CartItemCard: React.FC<CartItemCardProps> = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, x: -100 }}
      className="bg-white rounded-2xl shadow-lg p-4 flex gap-4"
    >
      {/* Image */}
      <div className="w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden">
        <img
          src={item.dish.image}
          alt={item.dish.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h4 className="font-bold text-gray-800">{item.dish.name}</h4>
            <p className="text-sm text-gray-600 line-clamp-1">{item.dish.description}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onRemove(item.dish.id)}
            className="text-red-500 hover:text-red-700 p-1"
          >
            <Trash2 className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="flex justify-between items-center">
          <div className="text-lg font-bold text-emerald-600">
            ${(item.dish.price * item.quantity).toFixed(2)}
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-3 py-2">
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onUpdateQuantity(item.dish.id, item.quantity - 1)}
              className="text-gray-600 hover:text-emerald-600"
            >
              <Minus className="w-4 h-4" />
            </motion.button>
            <span className="font-bold text-gray-800 w-8 text-center">{item.quantity}</span>
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onUpdateQuantity(item.dish.id, item.quantity + 1)}
              className="text-gray-600 hover:text-emerald-600"
            >
              <Plus className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CheckoutPage;