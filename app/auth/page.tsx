'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Phone, Shield } from 'lucide-react';
import { useAuth } from '@/components/providers/auth-provider';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import Link from 'next/link';

export default function AuthPage() {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, verifyOTP } = useAuth();
  const router = useRouter();

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length !== 10) {
      toast.error('Please enter a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    setStep('otp');
    try {
      await login(phone);
      setStep('otp');
      toast.success('OTP sent to your phone number');
    } catch (error) {
      toast.error('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 4) {
      toast.error('Please enter a valid 4-digit OTP');
      return;
    }

    setLoading(true);
    try {
      await verifyOTP(phone, otp);
      toast.success('Welcome to FoodieExpress!');
      router.push('/');
    } catch (error) {
      toast.error('Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>

        <Card className="shadow-xl border-0">
          <CardHeader className="text-center space-y-4">
            <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto">
              <span className="text-white font-bold text-xl">FE</span>
            </div>
            <div>
              <CardTitle className="text-2xl">Welcome to FoodieExpress</CardTitle>
              <CardDescription className="text-gray-600 mt-2">
                {step === 'phone' 
                  ? 'Enter your phone number to get started' 
                  : 'Enter the OTP sent to your phone'}
              </CardDescription>
            </div>
          </CardHeader>
          
          <CardContent>
            {step === 'phone' ? (
              <form onSubmit={handleSendOTP} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    Phone Number
                  </Label>
                  <div className="flex">
                    <div className="flex items-center px-3 bg-gray-50 border border-r-0 rounded-l-lg">
                      <span className="text-gray-600">+91</span>
                    </div>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="rounded-l-none flex-1"
                      required
                    />
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-orange-600 hover:bg-orange-700" 
                  disabled={loading || phone.length !== 10}
                >
                  {loading ? 'Sending OTP...' : 'Send OTP'}
                </Button>
                
                <div className="text-center">
                  <Link href="/" className="text-sm text-gray-600 hover:text-orange-600 transition-colors">
                    Continue as Guest
                  </Link>
                </div>
              </form>
            ) : (
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="otp" className="flex items-center gap-2">
                    <Shield className="w-4 h-4" />
                    Enter OTP
                  </Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="1234"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    className="text-center text-2xl tracking-widest"
                    maxLength={4}
                    required
                  />
                  <p className="text-sm text-gray-600 text-center">
                    OTP sent to +91 {phone}
                  </p>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-orange-600 hover:bg-orange-700" 
                  disabled={loading || otp.length !== 4}
                >
                  {loading ? 'Verifying...' : 'Verify & Continue'}
                </Button>
                
                <div className="flex items-center justify-center gap-2 text-sm">
                  <span className="text-gray-600">Didn't receive OTP?</span>
                  <Button
                    type="button"
                    variant="link"
                    className="p-0 h-auto text-orange-600 hover:text-orange-700"
                    onClick={() => setStep('phone')}
                  >
                    Change Number
                  </Button>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-blue-800 text-center">
                    <Shield className="w-4 h-4 inline mr-1" />
                    For demo purposes, use OTP: <span className="font-bold">1234</span>
                  </p>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
        
        <div className="text-center mt-6 text-sm text-gray-600">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </div>
      </div>
    </div>
  );
}