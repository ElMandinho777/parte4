import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Plus, Minus, Star, Clock, Euro } from 'lucide-react';
import { getDishesForRestaurant, getRestaurantById } from '../data';
import { useCart } from '../context/CartContext';
import { toast } from 'sonner';
import { Dish } from '../types';

const MenuPage: React.FC = () => {
  const { restaurantId } = useParams<{ restaurantId: string }>();
  const navigate = useNavigate();
  const { addItem, items } = useCart();

  const restaurant = restaurantId ? getRestaurantById(restaurantId) : undefined;
  const dishes = restaurantId ? getDishesForRestaurant(restaurantId) : [];

  if (!restaurant) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Restaurante no encontrado</h2>
        <button
          onClick={() => navigate('/')}
          className="text-emerald-600 hover:text-emerald-700 font-medium"
        >
          Volver a restaurantes
        </button>
      </div>
    );
  }

  const handleAddToCart = (dish: Dish) => {
    addItem(dish);
    toast.success(`${dish.name} añadido al carrito`, {
      duration: 2000,
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Back Button - Sticky */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ scale: 1.05, x: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/')}
        className="sticky top-20 z-40 flex items-center gap-2 mb-6 font-bold transition-all bg-gradient-to-r from-emerald-600 to-green-500 text-white px-6 py-3 rounded-xl shadow-lg hover:shadow-xl w-fit"
      >
        <ArrowLeft className="w-5 h-5" />
        Cambiar restaurante
      </motion.button>

      {/* Restaurant Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8"
      >
        <div className="relative h-48 md:h-64">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">{restaurant.name}</h1>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{restaurant.rating}</span>
              </div>
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <Clock className="w-4 h-4" />
                <span>{restaurant.deliveryTime} min</span>
              </div>
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <Euro className="w-4 h-4" />
                <span>Mín. ${restaurant.minOrder} • Envío ${restaurant.deliveryFee}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Menu Title */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Nuestro Menú</h2>
        <p className="text-gray-600">Añade los platos que quieras a tu pedido</p>
      </motion.div>

      {/* Dishes List */}
      <div className="space-y-4">
        {dishes.map((dish, idx) => (
          <DishCard
            key={dish.id}
            dish={dish}
            index={idx}
            onAdd={handleAddToCart}
            cartQuantity={items.find((item) => item.dish.id === dish.id)?.quantity || 0}
          />
        ))}
      </div>
    </div>
  );
};

interface DishCardProps {
  dish: Dish;
  index: number;
  onAdd: (dish: Dish) => void;
  cartQuantity: number;
}

const DishCard: React.FC<DishCardProps> = ({ dish, index, onAdd, cartQuantity }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="flex gap-4 p-4">
        {/* Image */}
        <div className="relative w-28 h-28 flex-shrink-0">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            className="w-full h-full rounded-xl overflow-hidden"
          >
            <img
              src={dish.image}
              alt={dish.name}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Quantity Badge */}
          <AnimatePresence>
            {cartQuantity > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-2 -right-2 bg-emerald-500 text-white min-w-[1.75rem] h-7 px-1.5 rounded-full flex items-center justify-center text-xs font-bold shadow-lg"
              >
                {cartQuantity}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-gray-800 mb-1">{dish.name}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{dish.description}</p>
          
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-emerald-600">
              ${dish.price.toFixed(2)}
            </div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onAdd(dish)}
              className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-6 py-2.5 rounded-xl font-medium shadow-lg shadow-emerald-200 hover:shadow-xl transition-shadow flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Añadir
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuPage;