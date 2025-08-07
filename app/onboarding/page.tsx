'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronLeft, ChevronRight, MapPin, Clock, Gift, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const onboardingSteps = [
  {
    id: 1,
    title: 'Order Your Favorite Food',
    description: 'Browse through our extensive menu and discover delicious meals from your favorite restaurants',
    icon: '🍽️',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    features: ['Wide variety of cuisines', 'Fresh ingredients', 'Chef specials']
  },
  {
    id: 2,
    title: 'Fast & Reliable Delivery',
    description: 'Get your food delivered hot and fresh within 30 minutes with real-time tracking',
    icon: '🚚',
    image: 'https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg',
    features: ['30-minute delivery', 'Live tracking', 'Hot & fresh food']
  },
  {
    id: 3,
    title: 'Exclusive Offers & Rewards',
    description: 'Enjoy amazing discounts, cashback offers, and earn rewards on every order',
    icon: '🎁',
    image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg',
    features: ['Daily offers', 'Cashback rewards', 'Referral bonuses']
  },
  {
    id: 4,
    title: 'Secure & Easy Payments',
    description: 'Multiple payment options with bank-level security for a seamless checkout experience',
    icon: '💳',
    image: 'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg',
    features: ['Multiple payment methods', 'Secure transactions', 'Quick checkout']
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleGetStarted();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    localStorage.setItem('onboarding-completed', 'true');
    router.push('/auth');
  };

  const handleGetStarted = () => {
    localStorage.setItem('onboarding-completed', 'true');
    router.push('/auth');
  };

  const currentStepData = onboardingSteps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-6">
        <Button
          variant="ghost"
          onClick={handlePrevious}
          disabled={currentStep === 0}
          className="opacity-60 hover:opacity-100"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
        
        <div className="flex gap-2">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentStep 
                  ? 'w-8 bg-orange-600' 
                  : index < currentStep 
                    ? 'w-2 bg-orange-300' 
                    : 'w-2 bg-gray-200'
              }`}
            />
          ))}
        </div>

        <Button variant="ghost" onClick={handleSkip} className="text-gray-600">
          Skip
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-20">
        <div className="w-full max-w-sm">
          {/* Image */}
          <div className="relative w-80 h-80 mx-auto mb-8 rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src={currentStepData.image}
              alt={currentStepData.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            <div className="absolute bottom-4 right-4 w-16 h-16 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl">
              {currentStepData.icon}
            </div>
          </div>

          {/* Content */}
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold text-gray-900">
              {currentStepData.title}
            </h1>
            <p className="text-gray-600 text-lg leading-relaxed">
              {currentStepData.description}
            </p>

            {/* Features */}
            <div className="space-y-2 pt-4">
              {currentStepData.features.map((feature, index) => (
                <div key={index} className="flex items-center justify-center gap-2 text-sm text-gray-700">
                  <div className="w-2 h-2 bg-orange-500 rounded-full" />
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="p-6 space-y-4">
        <Button
          onClick={handleNext}
          className="w-full bg-orange-600 hover:bg-orange-700 h-14 text-lg font-semibold rounded-2xl"
        >
          {currentStep === onboardingSteps.length - 1 ? 'Get Started' : 'Next'}
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}