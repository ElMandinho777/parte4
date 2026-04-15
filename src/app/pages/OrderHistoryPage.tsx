import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Star, Clock, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { Order } from '../types';

const OrderHistoryPage: React.FC = () => {
  const { orders, updateOrderRating } = useCart();
  const navigate = useNavigate();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  if (orders.length === 0) {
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
          <h2 className="text-2xl font-bold text-gray-800 mb-3">No tienes pedidos aún</h2>
          <p className="text-gray-600 mb-6">
            ¡Haz tu primer pedido y aparecerá aquí!
          </p>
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

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Mis Pedidos</h1>
        <p className="text-gray-600">Historial completo de tus pedidos</p>
      </motion.div>

      <div className="space-y-4">
        {orders.map((order, idx) => (
          <OrderCard
            key={order.id}
            order={order}
            index={idx}
            isExpanded={expandedOrder === order.id}
            onToggle={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
            onRate={(rating) => updateOrderRating(order.id, rating)}
          />
        ))}
      </div>
    </div>
  );
};

interface OrderCardProps {
  order: Order;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  onRate: (rating: number) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, index, isExpanded, onToggle, onRate }) => {
  const [hoveredStar, setHoveredStar] = useState(0);

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-700';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-blue-100 text-blue-700';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'Entregado';
      case 'in-progress':
        return 'En progreso';
      default:
        return 'Completado';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden"
    >
      {/* Header - Clickable */}
      <div
        onClick={onToggle}
        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-gray-800">
                Pedido #{order.orderNumber}
              </h3>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                  order.status
                )}`}
              >
                {getStatusText(order.status)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
              <MapPin className="w-4 h-4" />
              <span>{order.restaurant.name}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{formatDate(order.date)}</span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-2xl font-bold text-emerald-600 mb-2">
              ${order.total.toFixed(2)}
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isExpanded ? (
                <ChevronUp className="w-6 h-6 text-gray-400" />
              ) : (
                <ChevronDown className="w-6 h-6 text-gray-400" />
              )}
            </motion.div>
          </div>
        </div>

        {/* Quick Summary */}
        <div className="text-sm text-gray-600">
          {order.items.length} artículo{order.items.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-gray-200 overflow-hidden"
          >
            <div className="p-6 space-y-4">
              {/* Items List */}
              <div className="space-y-3">
                <h4 className="font-semibold text-gray-800">Artículos del pedido:</h4>
                {order.items.map((item) => (
                  <div
                    key={item.dish.id}
                    className="flex items-center gap-3 bg-gray-50 rounded-xl p-3"
                  >
                    <img
                      src={item.dish.image}
                      alt={item.dish.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h5 className="font-medium text-gray-800">{item.dish.name}</h5>
                      <p className="text-sm text-gray-600">Cantidad: {item.quantity}</p>
                    </div>
                    <div className="text-emerald-600 font-bold">
                      ${(item.dish.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 pt-4 border-t border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span>${order.deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-800 text-lg pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span className="text-emerald-600">${order.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Rating Section */}
              <div className="pt-4 border-t border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-3">
                  {order.userRating ? 'Tu calificación:' : '¿Cómo fue tu experiencia?'}
                </h4>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <motion.button
                      key={star}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                      onMouseEnter={() => !order.userRating && setHoveredStar(star)}
                      onMouseLeave={() => !order.userRating && setHoveredStar(0)}
                      onClick={() => !order.userRating && onRate(star)}
                      disabled={!!order.userRating}
                      className={`transition-colors ${
                        order.userRating ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= (order.userRating || hoveredStar)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    </motion.button>
                  ))}
                  {order.userRating && (
                    <span className="ml-2 text-gray-600 font-medium">
                      {order.userRating} de 5
                    </span>
                  )}
                </div>
                {!order.userRating && (
                  <p className="text-sm text-gray-500 mt-2">
                    Califica este pedido para ayudarnos a mejorar
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default OrderHistoryPage;
