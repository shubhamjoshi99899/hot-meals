'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/header';
import { BottomNavigation } from '@/components/layout/navigation';
import { CategoryFilter } from '@/components/menu/category-filter';
import { DietFilter } from '@/components/menu/diet-filter';
import { MenuItemCard } from '@/components/menu/menu-item-card';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useAppStore, MenuItem, CartItem } from '@/lib/store';
import { menuItems } from '@/lib/data/seed-data';
import { toast } from 'sonner';

export default function MenuPage() {
  const { 
    selectedBranch, 
    selectedCategory, 
    showVegOnly, 
    searchQuery, 
    setSearchQuery,
    addToCart 
  } = useAppStore();
  
  const [showFilters, setShowFilters] = useState(false);

  const filteredItems = useMemo(() => {
    return menuItems.filter(item => {
      // Branch filter
      if (selectedBranch && item.branchId !== selectedBranch.id) return false;
      
      // Category filter
      if (selectedCategory && item.categoryId !== selectedCategory) return false;
      
      // Diet filter
      if (showVegOnly && !item.isVeg) return false;
      
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.tags.some(tag => tag.toLowerCase().includes(query))
        );
      }
      
      return true;
    });
  }, [selectedBranch, selectedCategory, showVegOnly, searchQuery]);

  const handleAddToCart = (item: MenuItem) => {
    const cartItem: CartItem = {
      menuItemId: item.id,
      variantId: item.variants[0].id,
      quantity: 1,
      addons: {},
    };
    
    addToCart(cartItem);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pb-20 md:pb-8">
        <div className="container py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Our Menu</h1>
              {selectedBranch && (
                <p className="text-sm text-gray-600 mt-1">
                  From {selectedBranch.name}
                </p>
              )}
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </Button>
          </div>

          {/* Search & Filters */}
          <div className={`space-y-4 mb-6 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search for dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <CategoryFilter />
              <DietFilter />
            </div>
          </div>

          {/* Menu Items */}
          {filteredItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No items found
              </h3>
              <p className="text-gray-600">
                Try adjusting your filters or search terms
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map(item => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
}