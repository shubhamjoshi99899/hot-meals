'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Gift, Share2, Copy, Users, Trophy, Coins } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';
import Link from 'next/link';

export default function ReferPage() {
  const { user } = useAppStore();
  const [referralStats] = useState({
    totalReferred: 12,
    totalEarned: 600,
    pendingRewards: 150,
    thisMonth: 4,
  });

  const handleCopyReferralCode = () => {
    if (user?.referralCode) {
      navigator.clipboard.writeText(user.referralCode);
      toast.success('Referral code copied to clipboard!');
    }
  };

  const handleShareReferral = () => {
    if (navigator.share && user?.referralCode) {
      navigator.share({
        title: 'Join FoodieExpress',
        text: `Use my referral code ${user.referralCode} and get ₹50 off on your first order!`,
        url: `https://foodieexpress.com/ref/${user.referralCode}`,
      });
    } else {
      handleCopyReferralCode();
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Please Login</h2>
          <p className="text-gray-600 mb-4">You need to be logged in to access referrals</p>
          <Link href="/auth">
            <Button className="bg-orange-600 hover:bg-orange-700">Login</Button>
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
            <Link href="/profile">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-semibold">Refer & Earn</h1>
          </div>
        </div>
      </header>

      <main className="container py-6 max-w-2xl mx-auto space-y-6">
        {/* Hero Card */}
        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white overflow-hidden">
          <CardContent className="p-6 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Gift className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Invite Friends</h2>
                  <p className="text-orange-100">Earn ₹50 for each referral</p>
                </div>
              </div>
              
              <p className="text-orange-100 mb-6">
                Share your referral code with friends and family. When they place their first order, 
                you both get ₹50 in your wallet!
              </p>
              
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 mb-4">
                <p className="text-sm text-orange-100 mb-2">Your Referral Code</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold tracking-wider">{user.referralCode}</span>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={handleCopyReferralCode}
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </Button>
                </div>
              </div>
              
              <Button
                onClick={handleShareReferral}
                className="w-full bg-white text-orange-600 hover:bg-gray-100"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share with Friends
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{referralStats.totalReferred}</div>
              <div className="text-sm text-gray-600">Friends Referred</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Coins className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">₹{referralStats.totalEarned}</div>
              <div className="text-sm text-gray-600">Total Earned</div>
            </CardContent>
          </Card>
        </div>

        {/* How it Works */}
        <Card>
          <CardHeader>
            <CardTitle>How it Works</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-orange-600 font-bold text-sm">1</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Share your code</h3>
                <p className="text-sm text-gray-600">Send your referral code to friends and family</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-orange-600 font-bold text-sm">2</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">They sign up</h3>
                <p className="text-sm text-gray-600">Your friend creates an account using your code</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-orange-600 font-bold text-sm">3</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">First order placed</h3>
                <p className="text-sm text-gray-600">When they place their first order above ₹199</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 font-bold text-sm">4</span>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">You both earn!</h3>
                <p className="text-sm text-gray-600">₹50 credited to both your wallets</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Referrals */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Referrals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Priya S.</p>
                  <p className="text-sm text-gray-600">Joined 2 days ago</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-green-600">+₹50</p>
                  <p className="text-xs text-gray-500">Completed</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Rahul K.</p>
                  <p className="text-sm text-gray-600">Joined 1 week ago</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-yellow-600">₹50</p>
                  <p className="text-xs text-gray-500">Pending order</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Anjali M.</p>
                  <p className="text-sm text-gray-600">Joined 2 weeks ago</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-green-600">+₹50</p>
                  <p className="text-xs text-gray-500">Completed</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Terms */}
        <Card>
          <CardHeader>
            <CardTitle>Terms & Conditions</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-gray-600 space-y-2">
            <p>• Referral bonus is credited only when the referred user places their first order above ₹199</p>
            <p>• Maximum referral bonus per month is ₹1000</p>
            <p>• Referral rewards expire after 90 days if not used</p>
            <p>• FoodieExpress reserves the right to modify these terms at any time</p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}