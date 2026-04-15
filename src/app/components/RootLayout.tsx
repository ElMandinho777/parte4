import React from 'react';
import { Outlet } from 'react-router';
import { Toaster } from 'sonner';
import { CartProvider } from '../context/CartContext';
import { Header } from './Header';
import { FloatingCart } from './FloatingCart';

export const RootLayout: React.FC = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
        <Header />
        <main className="flex-1 pb-24">
          <Outlet />
        </main>
        <FloatingCart />
        <Toaster position="top-center" richColors closeButton />
      </div>
    </CartProvider>
  );
};
