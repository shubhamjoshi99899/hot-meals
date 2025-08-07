'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Minus, Leaf, Star, Sparkles, TrendingUp } from 'lucide-react';
import { MenuItem, useAppStore } from '@/lib/store';
import { cn } from '@/lib/utils';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuItemCard({ item, onAddToCart }: MenuItemCardProps) {
  const { cart } = useAppStore();
  const [selectedVariant, setSelectedVariant] = useState(item.variants[0]);
  
  const cartItem = cart.find(
    cartItem => cartItem.menuItemId === item.id && cartItem.variantId === selectedVariant.id
  );
  const quantity = cartItem?.quantity || 0;

  const getBadgeInfo = () => {
    if (item.isNew) return { label: 'NEW', className: 'bg-blue-500', icon: Sparkles };
    if (item.isBestseller) return { label: 'BESTSELLER', className: 'bg-orange-500', icon: TrendingUp };
    if (item.isRecommended) return { label: 'RECOMMENDED', className: 'bg-green-500', icon: Star };
    return null;
  };

  const badgeInfo = getBadgeInfo();

  return (
    <Card className="food-card group">
      <div className="relative">
        <div className="aspect-[4/3] relative overflow-hidden rounded-t-2xl">
          <Image
            src={item.images[0]}
            alt={item.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {badgeInfo && (
            <Badge className={cn("absolute top-3 left-3 text-white", badgeInfo.className)}>
              <badgeInfo.icon className="w-3 h-3 mr-1" />
              {badgeInfo.label}
            </Badge>
          )}
          <div className="absolute top-3 right-3">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shadow-md",
              item.isVeg ? "bg-green-100" : "bg-red-100"
            )}>
              {item.isVeg ? (
                <Leaf className="w-4 h-4 text-green-600" />
              ) : (
                <div className="w-2 h-2 bg-red-600 rounded-full" />
              )}
            </div>
          </div>
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg text-gray-900 mb-1 line-clamp-1">
            {item.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {item.description}
          </p>
          
          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {item.tags.slice(0, 2).map(tag => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
          
          {item.variants.length > 1 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {item.variants.map(variant => (
                  <Button
                    key={variant.id}
                    variant={selectedVariant.id === variant.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedVariant(variant)}
                    className="text-xs"
                  >
                    {variant.name} - ₹{variant.price}
                  </Button>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gray-900">
                ₹{selectedVariant.price}
              </span>
              {selectedVariant.originalPrice && (
                <span className="text-sm text-gray-500 line-through">
                  ₹{selectedVariant.originalPrice}
                </span>
              )}
            </div>
            
            {!item.isAvailable ? (
              <Button disabled variant="outline" size="sm">
                Not Available
              </Button>
            ) : quantity > 0 ? (
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => {
                    // Handle quantity decrease
                  }}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="font-semibold w-8 text-center">{quantity}</span>
                <Button
                  size="icon"
                  className="h-8 w-8 bg-orange-600 hover:bg-orange-700"
                  onClick={() => onAddToCart(item)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => onAddToCart(item)}
                className="bg-orange-600 hover:bg-orange-700"
                size="sm"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add
              </Button>
            )}
          </div>
        </CardContent>
      </div>
    </Card>
  );
}