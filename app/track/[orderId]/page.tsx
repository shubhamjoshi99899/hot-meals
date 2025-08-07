'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, MapPin, Phone, Clock, CheckCircle, Truck, ChefHat, Package } from 'lucide-react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

const orderStatuses = [
  { id: 'confirmed', label: 'Order Confirmed', icon: CheckCircle, time: '2:30 PM' },
  { id: 'preparing', label: 'Preparing', icon: ChefHat, time: '2:35 PM' },
  { id: 'ready', label: 'Ready for Pickup', icon: Package, time: '2:58 PM' },
  { id: 'out_for_delivery', label: 'Out for Delivery', icon: Truck, time: '3:05 PM' },
  { id: 'delivered', label: 'Delivered', icon: CheckCircle, time: '' },
];

export default function TrackOrderPage() {
  const params = useParams();
  const [currentStatus, setCurrentStatus] = useState('out_for_delivery');
  const [estimatedTime, setEstimatedTime] = useState('15 mins');

  const currentStatusIndex = orderStatuses.findIndex(status => status.id === currentStatus);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container py-4">
          <div className="flex items-center gap-4">
            <Link href="/orders">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-semibold">Track Order</h1>
              <p className="text-sm text-gray-600">Order #{params.orderId}</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container py-6 max-w-2xl mx-auto space-y-6">
        {/* Delivery Status */}
        <Card>
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-orange-600" />
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Your order is on the way!
              </h2>
              <p className="text-gray-600">
                Estimated delivery in <span className="font-semibold text-orange-600">{estimatedTime}</span>
              </p>
            </div>

            {/* Progress Steps */}
            <div className="space-y-4">
              {orderStatuses.map((status, index) => {
                const isCompleted = index <= currentStatusIndex;
                const isCurrent = index === currentStatusIndex;
                
                return (
                  <div key={status.id} className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isCompleted 
                        ? 'bg-green-100 text-green-600' 
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      <status.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className={`font-medium ${
                        isCompleted ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {status.label}
                      </p>
                      {status.time && (
                        <p className="text-sm text-gray-500">{status.time}</p>
                      )}
                    </div>
                    {isCurrent && (
                      <Badge className="bg-orange-100 text-orange-800">
                        Current
                      </Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Driver Info */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Delivery Partner</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="font-semibold text-blue-600">RK</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Rajesh Kumar</p>
                  <p className="text-sm text-gray-600">DL 01 AB 1234</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-yellow-500">⭐</span>
                    <span className="text-sm text-gray-600">4.8</span>
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4 mr-1" />
                Call
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Address */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Delivery Address
            </h3>
            <div>
              <p className="font-medium">Home</p>
              <p className="text-gray-600">Sai Pawan Estate, Kachiguda</p>
              <p className="text-gray-600">Hyderabad, Telangana 500027</p>
            </div>
          </CardContent>
        </Card>

        {/* Order Items */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Order Items</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Chicken Tandoori Roll</p>
                  <p className="text-sm text-gray-600">Single Roll</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹180</p>
                  <p className="text-sm text-gray-600">Qty: 1</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Masala Chai</p>
                  <p className="text-sm text-gray-600">Regular</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">₹25</p>
                  <p className="text-sm text-gray-600">Qty: 2</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help */}
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-gray-600 mb-4">Need help with your order?</p>
            <Button variant="outline" className="w-full">
              Contact Support
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}