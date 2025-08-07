'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { menuItems } from '@/lib/data/seed-data';
import Link from 'next/link';

export function FloatingCart() {
  const { cart } = useAppStore();

  if (cart.length === 0) return null;

  const cartItemsWithDetails = cart.map(cartItem => {
    const menuItem = menuItems.find(item => item.id === cartItem.menuItemId);
    const variant = menuItem?.variants.find(v => v.id === cartItem.variantId);
    return { ...cartItem, menuItem, variant };
  });

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItemsWithDetails.reduce(
    (total, item) => total + (item.variant?.price || 0) * item.quantity,
    0
  );

  return (
    <div className="fixed bottom-20 md:bottom-8 left-4 right-4 z-50">
      <Link href="/cart">
        <Button className="w-full bg-orange-600 hover:bg-orange-700 h-14 rounded-2xl shadow-lg flex items-center justify-between px-6 animate-bounce-gentle">
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingCart className="w-6 h-6" />
              <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-white text-orange-600">
                {totalItems}
              </Badge>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium">
                {totalItems} item{totalItems > 1 ? 's' : ''}
              </p>
              <p className="text-xs opacity-90">View Cart</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">₹{totalPrice}</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </Button>
      </Link>
    </div>
  );
}