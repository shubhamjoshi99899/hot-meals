'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { BottomNavigation } from '@/components/layout/navigation';
import { Clock, MapPin, Phone, RotateCcw, CheckCircle } from 'lucide-react';
import { useAppStore, Order, OrderStatus } from '@/lib/store';

const mockOrders: Order[] = [
  {
    id: 'ord-001',
    userId: 'user-1',
    branchId: 'branch-1',
    items: [],
    deliveryAddress: {
      id: 'addr-1',
      type: 'home',
      address: '123 Main Street, Apartment 4B',
      lat: 28.6139,
      lng: 77.2090,
      isDefault: true,
    },
    status: 'out_for_delivery',
    totalAmount: 450,
    deliveryFee: 40,
    taxes: 23,
    discount: 0,
    paymentMethod: 'cod',
    createdAt: '2024-01-15T18:30:00Z',
    estimatedDelivery: '2024-01-15T19:15:00Z',
    driverInfo: {
      id: 'driver-1',
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      rating: 4.8,
      vehicleNumber: 'DL 01 AB 1234',
      currentLat: 28.6129,
      currentLng: 77.2085,
    },
    trackingUpdates: [
      {
        status: 'pending',
        timestamp: '2024-01-15T18:30:00Z',
        message: 'Order placed successfully',
      },
      {
        status: 'confirmed',
        timestamp: '2024-01-15T18:32:00Z',
        message: 'Order confirmed by restaurant',
      },
      {
        status: 'preparing',
        timestamp: '2024-01-15T18:35:00Z',
        message: 'Your order is being prepared',
      },
      {
        status: 'out_for_delivery',
        timestamp: '2024-01-15T18:58:00Z',
        message: 'Order picked up by delivery partner',
      },
    ],
  },
  {
    id: 'ord-002',
    userId: 'user-1',
    branchId: 'branch-2',
    items: [],
    deliveryAddress: {
      id: 'addr-1',
      type: 'home',
      address: '123 Main Street, Apartment 4B',
      lat: 28.6139,
      lng: 77.2090,
      isDefault: true,
    },
    status: 'delivered',
    totalAmount: 680,
    deliveryFee: 50,
    taxes: 34,
    discount: 100,
    paymentMethod: 'upi',
    createdAt: '2024-01-14T19:15:00Z',
    estimatedDelivery: '2024-01-14T20:00:00Z',
    trackingUpdates: [
      {
        status: 'delivered',
        timestamp: '2024-01-14T19:55:00Z',
        message: 'Order delivered successfully',
      },
    ],
  },
];

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState<'ongoing' | 'history'>('ongoing');
  const { user } = useAppStore();

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'preparing': return 'bg-orange-100 text-orange-800';
      case 'ready': return 'bg-purple-100 text-purple-800';
      case 'out_for_delivery': return 'bg-indigo-100 text-indigo-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: OrderStatus) => {
    switch (status) {
      case 'pending': return 'Order Placed';
      case 'confirmed': return 'Confirmed';
      case 'preparing': return 'Preparing';
      case 'ready': return 'Ready for Pickup';
      case 'out_for_delivery': return 'Out for Delivery';
      case 'delivered': return 'Delivered';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const ongoingOrders = mockOrders.filter(order => 
    !['delivered', 'cancelled'].includes(order.status)
  );

  const pastOrders = mockOrders.filter(order => 
    ['delivered', 'cancelled'].includes(order.status)
  );

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="pb-20 md:pb-8">
          <div className="container py-12 text-center">
            <div className="max-w-md mx-auto">
              <Clock className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Please Login
              </h2>
              <p className="text-gray-600 mb-8">
                You need to be logged in to view your orders.
              </p>
              <Button className="bg-orange-600 hover:bg-orange-700">
                Login / Sign Up
              </Button>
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
      
      <main className="pb-20 md:pb-8">
        <div className="container py-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Orders</h1>
          
          {/* Tab Navigation */}
          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('ongoing')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'ongoing'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Ongoing Orders ({ongoingOrders.length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'history'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Order History ({pastOrders.length})
            </button>
          </div>

          {/* Orders List */}
          <div className="space-y-4">
            {(activeTab === 'ongoing' ? ongoingOrders : pastOrders).map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <CardContent className="p-0">
                  {/* Order Header */}
                  <div className="p-4 border-b border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <Badge className={getStatusColor(order.status)}>
                          {getStatusText(order.status)}
                        </Badge>
                        <span className="text-sm text-gray-600">
                          Order #{order.id.slice(-6)}
                        </span>
                      </div>
                      <span className="font-semibold">
                        ₹{order.totalAmount}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {formatTime(order.createdAt)}
                      </span>
                      <span>•</span>
                      <span>{order.items.length || 3} items</span>
                      <span>•</span>
                      <span className="capitalize">{order.paymentMethod}</span>
                    </div>
                  </div>

                  {/* Delivery Info */}
                  {order.status === 'out_for_delivery' && order.driverInfo && (
                    <div className="p-4 bg-blue-50 border-b">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {order.driverInfo.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {order.driverInfo.vehicleNumber} • ⭐ {order.driverInfo.rating}
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Phone className="w-4 h-4 mr-1" />
                          Call
                        </Button>
                      </div>
                      <div className="mt-3 text-sm text-blue-700">
                        ETA: {formatTime(order.estimatedDelivery)}
                      </div>
                    </div>
                  )}

                  {/* Order Actions */}
                  <div className="p-4 flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      View Details
                    </Button>
                    {order.status === 'delivered' && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="flex items-center gap-1"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Reorder
                      </Button>
                    )}
                    {order.status === 'out_for_delivery' && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700">
                        <MapPin className="w-4 h-4 mr-1" />
                        Track Live
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {((activeTab === 'ongoing' && ongoingOrders.length === 0) ||
            (activeTab === 'history' && pastOrders.length === 0)) && (
            <div className="text-center py-12">
              <CheckCircle className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {activeTab === 'ongoing' ? 'No ongoing orders' : 'No order history'}
              </h3>
              <p className="text-gray-600 mb-8">
                {activeTab === 'ongoing' 
                  ? 'You don\'t have any active orders right now.'
                  : 'You haven\'t placed any orders yet.'
                }
              </p>
              <Button className="bg-orange-600 hover:bg-orange-700">
                Order Now
              </Button>
            </div>
          )}
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}