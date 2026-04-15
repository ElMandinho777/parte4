import { Restaurant, Dish } from './types';

export const restaurants: Restaurant[] = [
  {
    id: 'r1',
    name: 'Pizzería Napoli',
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    rating: 4.8,
    deliveryTime: '25-35',
    minOrder: 200,
    deliveryFee: 60,
    totalRatings: 0,
  },
  {
    id: 'r2',
    name: 'Sushi Roll',
    category: 'asian',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
    rating: 4.9,
    deliveryTime: '30-40',
    minOrder: 300,
    deliveryFee: 70,
    totalRatings: 0,
  },
  {
    id: 'r3',
    name: 'Burger Norte',
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop',
    rating: 4.7,
    deliveryTime: '20-30',
    minOrder: 160,
    deliveryFee: 50,
    totalRatings: 0,
  },
  {
    id: 'r4',
    name: 'Mamma Mia Express',
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    rating: 4.6,
    deliveryTime: '25-35',
    minOrder: 240,
    deliveryFee: 60,
    totalRatings: 0,
  },
];

export const dishes: Dish[] = [
  // Pizzería Napoli
  {
    id: 'm1',
    name: 'Margarita',
    price: 170,
    image: 'https://images.unsplash.com/photo-1667207394004-acb6aaf4790e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    description: 'Clásica pizza con tomate fresco, mozzarella y albahaca',
    restaurantId: 'r1',
  },
  {
    id: 'm2',
    name: 'Cuatro Quesos',
    price: 218,
    image: 'https://images.unsplash.com/photo-1595378833483-c995dbe4d74f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    description: 'Mezcla perfecta de mozzarella, gorgonzola, parmesano y provolone',
    restaurantId: 'r1',
  },
  // Sushi Roll
  {
    id: 'm3',
    name: 'Menú Maki (12 pzs)',
    price: 280,
    image: 'https://images.unsplash.com/photo-1676037150304-e4c4a1d585f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    description: 'Selección de 12 piezas de maki variado con salmón y atún',
    restaurantId: 'r2',
  },
  {
    id: 'm4',
    name: 'Yakisoba',
    price: 190,
    image: 'https://images.unsplash.com/photo-1766871139471-6d381e37b651?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    description: 'Fideos salteados con verduras y pollo al estilo japonés',
    restaurantId: 'r2',
  },
  // Burger Norte
  {
    id: 'm5',
    name: 'Clásica + Patatas',
    price: 220,
    image: 'https://images.unsplash.com/photo-1770404645621-9828d9b07f2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    description: 'Hamburguesa de ternera 200g con queso cheddar, lechuga, tomate y patatas fritas',
    restaurantId: 'r3',
  },
  {
    id: 'm6',
    name: 'Veggie',
    price: 210,
    image: 'https://images.unsplash.com/photo-1522790683078-0cca6ee71460?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    description: 'Hamburguesa vegetal con aguacate, rúcula y salsa especial',
    restaurantId: 'r3',
  },
  // Mamma Mia Express
  {
    id: 'm7',
    name: 'Calzone',
    price: 180,
    image: 'https://images.unsplash.com/photo-1536964549204-cce9eab227bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    description: 'Pizza cerrada rellena de jamón, champiñones y mozzarella',
    restaurantId: 'r4',
  },
  {
    id: 'm8',
    name: 'Prosciutto',
    price: 230,
    image: 'https://images.unsplash.com/photo-1706982690618-6febc55ef49a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    description: 'Pizza con jamón de Parma, rúcula fresca y parmesano',
    restaurantId: 'r4',
  },
];

export const getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    pizza: 'Pizza',
    asian: 'Asiática',
    burgers: 'Hamburguesas',
  };
  return labels[category] || category;
};

export const getDishesForRestaurant = (restaurantId: string): Dish[] => {
  return dishes.filter((dish) => dish.restaurantId === restaurantId);
};

export const getRestaurantById = (id: string): Restaurant | undefined => {
  return restaurants.find((restaurant) => restaurant.id === id);
};