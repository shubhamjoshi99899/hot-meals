'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Header } from '@/components/layout/header';
import { BottomNavigation } from '@/components/layout/navigation';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, Trash2, ShoppingCart, Tag } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { menuItems } from '@/lib/data/seed-data';
import { toast } from 'sonner';
import Link from 'next/link';
import Image from 'next/image';

export default function CartPage() {
  const { cart, selectedBranch, updateCartItem, removeFromCart } = useAppStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  const cartItemsWithDetails = cart.map(cartItem => {
    const menuItem = menuItems.find(item => item.id === cartItem.menuItemId);
    const variant = menuItem?.variants.find(v => v.id === cartItem.variantId);
    return { ...cartItem, menuItem, variant };
  });

  const subtotal = cartItemsWithDetails.reduce(
    (total, item) => total + (item.variant?.price || 0) * item.quantity,
    0
  );

  const deliveryFee = selectedBranch?.deliveryFee || 40;
  const taxes = Math.round(subtotal * 0.05); // 5% tax
  const discount = appliedCoupon === 'FIRST20' ? Math.min(subtotal * 0.2, 100) : 0;
  const total = subtotal + deliveryFee + taxes - discount;

  const handleQuantityChange = (itemId: string, variantId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromCart(itemId, variantId);
      toast.success('Item removed from cart');
    } else {
      updateCartItem(itemId, variantId, { quantity: newQuantity });
    }
  };

  const handleApplyCoupon = () => {
    if (couponCode === 'FIRST20') {
      setAppliedCoupon(couponCode);
      toast.success('Coupon applied successfully!');
    } else {
      toast.error('Invalid coupon code');
    }
    setCouponCode('');
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    toast.success('Coupon removed');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="pb-20 md:pb-8">
          <div className="container py-12 text-center">
            <div className="max-w-md mx-auto">
              <ShoppingCart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Your cart is empty
              </h2>
              <p className="text-gray-600 mb-8">
                Looks like you haven't added any items to your cart yet.
              </p>
              <Link href="/menu">
                <Button className="bg-orange-600 hover:bg-orange-700">
                  Browse Menu
                </Button>
              </Link>
            </div>
          </div>
        </main>
        <BottomNavigation />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pb-32 md:pb-8">
        <div className="container py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Cart</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItemsWithDetails.map((item, index) => {
                if (!item.menuItem || !item.variant) return null;
                
                return (
                  <Card key={`${item.menuItemId}-${item.variantId}-${index}`}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="w-20 h-20 relative flex-shrink-0 rounded-lg overflow-hidden">
                          <Image
                            src={item.menuItem.images[0]}
                            alt={item.menuItem.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-900">
                                {item.menuItem.name}
                              </h3>
                              <p className="text-sm text-gray-600">
                                {item.variant.name}
                              </p>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFromCart(item.menuItemId, item.variantId)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => handleQuantityChange(
                                  item.menuItemId, 
                                  item.variantId, 
                                  item.quantity - 1
                                )}
                              >
                                <Minus className="w-3 h-3" />
                              </Button>
                              <span className="font-semibold w-8 text-center">
                                {item.quantity}
                              </span>
                              <Button
                                size="icon"
                                className="h-8 w-8 bg-orange-600 hover:bg-orange-700"
                                onClick={() => handleQuantityChange(
                                  item.menuItemId, 
                                  item.variantId, 
                                  item.quantity + 1
                                )}
                              >
                                <Plus className="w-3 h-3" />
                              </Button>
                            </div>
                            <span className="font-bold text-lg">
                              ₹{(item.variant.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-lg font-semibold">Order Summary</h3>
                  
                  {/* Coupon Section */}
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      />
                      <Button 
                        onClick={handleApplyCoupon}
                        variant="outline"
                        disabled={!couponCode}
                      >
                        Apply
                      </Button>
                    </div>
                    {appliedCoupon && (
                      <div className="flex items-center justify-between bg-green-50 p-2 rounded-lg">
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          <Tag className="w-3 h-3 mr-1" />
                          {appliedCoupon}
                        </Badge>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={handleRemoveCoupon}
                          className="text-red-600 hover:text-red-800"
                        >
                          Remove
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <Separator />
                  
                  {/* Bill Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>₹{deliveryFee.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxes & Charges</span>
                      <span>₹{taxes.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-green-600">
                        <span>Discount</span>
                        <span>-₹{discount.toFixed(2)}</span>
                      </div>
                    )}
                  </div>
                  
                  <Separator />
                  
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                  
                  <Link href="/checkout" className="block">
                    <Button className="w-full bg-orange-600 hover:bg-orange-700" size="lg">
                      Proceed to Checkout
                    </Button>
                  </Link>
                  
                  <p className="text-xs text-gray-500 text-center">
                    By placing this order, you agree to our Terms & Conditions
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}