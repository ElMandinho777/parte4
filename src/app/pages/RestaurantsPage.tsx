import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, Star, Clock, Euro } from 'lucide-react';
import { useNavigate } from 'react-router';
import { restaurants, getCategoryLabel } from '../data';
import { Restaurant } from '../types';

const RestaurantsPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { value: 'all', label: 'Todos' },
    { value: 'pizza', label: 'Pizza' },
    { value: 'asian', label: 'Asiática' },
    { value: 'burgers', label: 'Hamburguesas' },
  ];

  const filteredRestaurants =
    selectedCategory === 'all'
      ? restaurants
      : restaurants.filter((r) => r.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-2">¿Qué te apetece hoy?</h2>
        <p className="text-gray-600">Elige tu restaurante favorito y empieza tu pedido</p>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 mb-3">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-gray-700">Categorías</span>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <motion.button
              key={category.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-6 py-2.5 rounded-full font-medium text-sm whitespace-nowrap transition-all ${
                selectedCategory === category.value
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Restaurants Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filteredRestaurants.map((restaurant, idx) => (
          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
            index={idx}
            onClick={() => navigate(`/menu/${restaurant.id}`)}
          />
        ))}
      </motion.div>
    </div>
  );
};

interface RestaurantCardProps {
  restaurant: Restaurant;
  index: number;
  onClick: () => void;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, index, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
        
        {/* Category Badge */}
        <motion.div
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          transition={{ delay: index * 0.1 + 0.2 }}
          className="absolute top-3 left-3 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg"
        >
          {getCategoryLabel(restaurant.category)}
        </motion.div>

        {/* Rating Badge */}
        <motion.div
          initial={{ x: 100 }}
          animate={{ x: 0 }}
          transition={{ delay: index * 0.1 + 0.2 }}
          className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full flex items-center gap-1 shadow-lg"
        >
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-bold text-gray-800">{restaurant.rating}</span>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-emerald-600 transition-colors">
          {restaurant.name}
        </h3>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span>{restaurant.deliveryTime} min</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Euro className="w-4 h-4 text-emerald-600" />
            <span>Mínimo ${restaurant.minOrder} • Envío ${restaurant.deliveryFee}</span>
          </div>
        </div>

        {/* CTA */}
        <motion.div
          whileHover={{ x: 5 }}
          className="mt-4 text-emerald-600 font-medium text-sm flex items-center gap-1"
        >
          <span>Ver menú</span>
          <span>→</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default RestaurantsPage;