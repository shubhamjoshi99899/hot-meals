'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, MapPin, Clock, CreditCard, Smartphone, Wallet, Plus } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { menuItems } from '@/lib/data/seed-data';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, selectedBranch, user, clearCart } = useAppStore();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [deliveryTime, setDeliveryTime] = useState('asap');
  const [instructions, setInstructions] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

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
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes;

  const handlePlaceOrder = async () => {
    if (!user) {
      toast.error('Please login to place order');
      router.push('/auth');
      return;
    }

    setLoading(true);
    try {
      // Simulate order placement
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      clearCart();
      toast.success('Order placed successfully!');
      router.push('/orders');
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-4">Add some items to proceed with checkout</p>
          <Link href="/menu">
            <Button className="bg-orange-600 hover:bg-orange-700">Browse Menu</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container py-4">
          <div className="flex items-center gap-4">
            <Link href="/cart">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-semibold">Checkout</h1>
          </div>
        </div>
      </header>

      <main className="container py-6 max-w-2xl mx-auto space-y-6">
        {/* Delivery Address */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Delivery Address
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Home</p>
                <p className="text-sm text-gray-600">Sai Pawan Estate, Kachiguda, Hyderabad</p>
                <p className="text-sm text-gray-600">Telangana 500027</p>
              </div>
              <Button variant="outline" size="sm">
                Change
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Time */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              Delivery Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={deliveryTime} onValueChange={setDeliveryTime}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="asap" id="asap" />
                <Label htmlFor="asap">ASAP (30-35 mins)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="scheduled" id="scheduled" />
                <Label htmlFor="scheduled">Schedule for later</Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Order Items */}
        <Card>
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cartItemsWithDetails.map((item, index) => {
              if (!item.menuItem || !item.variant) return null;
              
              return (
                <div key={`${item.menuItemId}-${item.variantId}-${index}`} className="flex justify-between items-center">
                  <div className="flex-1">
                    <h3 className="font-medium">{item.menuItem.name}</h3>
                    <p className="text-sm text-gray-600">{item.variant.name}</p>
                    <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-semibold">₹{(item.variant.price * item.quantity).toFixed(2)}</span>
                </div>
              );
            })}
            
            <Separator />
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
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
            </div>
            
            <Separator />
            
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        {/* Special Instructions */}
        <Card>
          <CardHeader>
            <CardTitle>Special Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Any special requests for your order..."
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              rows={3}
            />
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="cod" id="cod" />
                <Wallet className="w-5 h-5 text-green-600" />
                <Label htmlFor="cod" className="flex-1">Cash on Delivery</Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="upi" id="upi" />
                <Smartphone className="w-5 h-5 text-purple-600" />
                <Label htmlFor="upi" className="flex-1">UPI</Label>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="card" id="card" />
                <CreditCard className="w-5 h-5 text-blue-600" />
                <Label htmlFor="card" className="flex-1">Credit/Debit Card</Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Place Order Button */}
        <Button
          onClick={handlePlaceOrder}
          disabled={loading}
          className="w-full bg-orange-600 hover:bg-orange-700 h-14 text-lg font-semibold rounded-xl"
        >
          {loading ? 'Placing Order...' : `Place Order - ₹${total.toFixed(2)}`}
        </Button>
      </main>
    </div>
  );
}