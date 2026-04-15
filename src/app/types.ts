export interface Restaurant {
  id: string;
  name: string;
  category: 'pizza' | 'asian' | 'burgers';
  image: string;
  rating: number;
  deliveryTime: string;
  minOrder: number;
  deliveryFee: number;
  totalRatings?: number;
  userRating?: number;
}

export interface Dish {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  restaurantId: string;
}

export interface CartItem {
  dish: Dish;
  quantity: number;
}

export interface OrderSummary {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  restaurant: Restaurant;
}

export interface Order {
  id: string;
  orderNumber: number;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  restaurant: Restaurant;
  date: Date;
  status: 'completed' | 'in-progress' | 'delivered';
  userRating?: number;
}