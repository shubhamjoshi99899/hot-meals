"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BottomNavigation } from "@/components/layout/navigation";
import { FloatingCart } from "@/components/cart/floating-cart";
import {
  MapPin,
  Clock,
  Star,
  TrendingUp,
  Utensils,
  Search,
  ChevronDown,
  User,
  Leaf,
  Plus,
  Minus,
  Gift,
  CreditCard,
  Smartphone,
  Wallet,
} from "lucide-react";
import { useAppStore, MenuItem } from "@/lib/store";
import { categories } from "@/lib/data/seed-data";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useInstallPrompt } from "@/lib/use-install-prompt";
import { PWAInstallPrompt } from "@/components/pwa/install-prompt";
import { getBranches, Branch } from "@/app/branch-selection/service/branch-service"; 
import { getMenuItemsByBranch } from "@/app/menu/service/menu-service";
import { toast } from "sonner";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import useEmblaCarousel from 'embla-carousel-react';
import AutoPlay from 'embla-carousel-autoplay';

export default function HomePage() {
  const {
    selectedBranch,
    setSelectedBranch,
    user,
    showVegOnly,
    setShowVegOnly,
    addToCart,
    cart,
  } = useAppStore();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isInstallable, promptInstall } = useInstallPrompt();
  const { userLocationDetails } = useAppStore();
  
  const [allBranches, setAllBranches] = useState<Branch[]>([]);
  const [branchMenuItems, setBranchMenuItems] = useState<MenuItem[]>([]); 

  const autoplayPlugin = useRef(
    AutoPlay({ delay: 3000, stopOnInteraction: false })
  );

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const fetchAllBranches = async () => {
      try {
        const branchesData = await getBranches();
        setAllBranches(branchesData);
      } catch (error) {
        console.error("Failed to fetch branches for selector:", error);
      }
    };
    fetchAllBranches();
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchMenuForBranch = async () => {
      if (selectedBranch) {
        try {
          const menu = await getMenuItemsByBranch(selectedBranch.id);
          setBranchMenuItems(menu);
        } catch (error) {
          console.error(`Failed to fetch menu for branch ${selectedBranch.id}`, error);
          toast.error("Could not load menu. Please try again.");
        }
      }
    };

    if (selectedBranch) {
      fetchMenuForBranch();
    } else {
      router.push("/splash");
    }
  }, [selectedBranch, router]);

  const fullAddress = userLocationDetails?.referencePlace?.description || "No location selected";
  const addressParts = fullAddress.split(",");
  const mainAddress = addressParts[0] || "Unknown Location";
  const subAddress = addressParts.slice(1).join(",").trim();

  const recentOrders = branchMenuItems.slice(0, 3).map(item => ({
    id: item.id,
    name: item.name,
    image: item.images[0],
    price: item.variants[0].price,
    lastOrdered: "Recently",
  }));

  const offers = [
    {
      id: "1",
      title: "20% OFF on Non-Veg Rolls",
      subtitle: "Valid till midnight",
      image:
        "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg",
      color: "from-red-500 to-red-600",
    },
    {
      id: "2",
      title: "Buy 2 Get 1 FREE Coke",
      subtitle: "On orders above ₹299",
      image:
        "https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: "3",
      title: "Free Delivery Above ₹249",
      subtitle: "No delivery charges",
      image:
        "https://images.pexels.com/photos/4393021/pexels-photo-4393021.jpeg",
      color: "from-green-500 to-green-600",
    },
  ];

  const paymentOptions = [
    { id: "1", name: "UPI", icon: Smartphone, color: "text-purple-600" },
    { id: "2", name: "Cards", icon: CreditCard, color: "text-blue-600" },
    { id: "3", name: "Wallet", icon: Wallet, color: "text-green-600" },
  ];

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const handleReorderItem = (item: any) => {
    const menuItem = branchMenuItems.find((mi) => mi.id === item.id);
    if (menuItem) {
      setSelectedItem(menuItem);
      setSelectedVariant(menuItem.variants[0]);
      setQuantity(1);
    }
  };

  const handleAddToCart = () => {
    if (selectedItem && selectedVariant) {
      addToCart({
        menuItemId: selectedItem.id,
        variantId: selectedVariant.id,
        quantity,
        addons: {},
      });
      setSelectedItem(null);
      setQuantity(1);
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    router.push(`/menu?category=${categoryId}`);
  };

  if (!selectedBranch) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {isInstallable && <PWAInstallPrompt />}

      <main className="pb-20 md:pb-8">
        <section className="relative min-h-[300px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600">
            <Image
              src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
              alt="Deal of the day"
              fill
              className="object-cover opacity-30"
            />
          </div>
          <div className="relative z-10 container pt-6 pb-8 text-white">
            <div className="space-y-4 mb-6">
              <div>
                <Label className="text-xs text-orange-100 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Delivering to
                </Label>
                <p className="font-bold text-white text-lg leading-tight truncate">
                  {mainAddress}
                </p>
                <p className="text-xs text-orange-100 truncate">{subAddress}</p>
              </div>
              
              <Select
                value={selectedBranch.id}
                onValueChange={(value) => {
                  const branch = allBranches.find((b) => b.id === value);
                  if (branch) setSelectedBranch(branch);
                }}
              >
                <SelectTrigger className="w-full bg-white/20 border-white/30 text-white font-medium rounded-lg [&>svg]:w-5 [&>svg]:h-5 [&>svg]:stroke-[4]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {allBranches.map((branch) => (
                    <SelectItem key={branch.id} value={branch.id}>
                      {branch.name.replace("FoodieExpress ", "")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <h1 className="text-2xl font-bold mb-2">
              {getGreeting()}
              {user?.name && `, ${user.name.split(" ")[0]}`}! 🍽️
            </h1>
            <p className="text-orange-100 mb-6">
              What would you like to eat today?
            </p>

            <div className="flex items-center gap-4 mb-4">
              <div className="relative flex-1">
                <Input
                  placeholder="Search for dishes, restaurants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  startAdornment={<Search className="text-gray-400 w-5 h-5" />}
                />
              </div>

              <div className="flex flex-col items-center space-y-1 flex-shrink-0">
                <Label
                  htmlFor="veg-only"
                  className="text-xs font-medium text-white flex items-center gap-1"
                >
                  Veg Only
                  <div className="w-3 h-3 border border-green-400 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                  </div>
                </Label>
                <Switch
                  id="veg-only"
                  checked={showVegOnly}
                  onCheckedChange={setShowVegOnly}
                  className="data-[state=checked]:bg-green-600"
                />
              </div>
            </div>
          </div>
        </section>

         {/* Offers Section */}
        <section className="container py-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Gift className="w-5 h-5 text-orange-600" />
            Offers for You
          </h2>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[autoplayPlugin.current]}
            onMouseEnter={() => autoplayPlugin.current.stop()}
            onMouseLeave={() => autoplayPlugin.current.play()}
            className="w-full"
          >
            <CarouselContent>
              {offers.map((offer) => (
                <CarouselItem key={offer.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card
                      className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                    >
                      <div
                        className={`relative h-32 bg-gradient-to-r ${offer.color}`}
                      >
                        <Image
                          src={offer.image}
                          alt={offer.title}
                          fill
                          className="object-cover opacity-30"
                        />
                        <div className="absolute inset-0 p-4 flex flex-col justify-center text-white">
                          <h3 className="font-semibold text-lg mb-1">
                            {offer.title}
                          </h3>
                          <p className="text-sm opacity-90">{offer.subtitle}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </section>

        {/* Reorder Section */}
        {recentOrders.length > 0 && (
          <section className="container py-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Reorder
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2" ref={scrollRef}>
              {recentOrders.map((item) => (
                <Card
                  key={item.id}
                  className="flex-shrink-0 w-32 cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleReorderItem(item)}
                >
                  <CardContent className="p-3">
                    <div className="aspect-square relative mb-2 rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <h3 className="text-xs font-medium text-gray-900 line-clamp-2 mb-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-gray-600">₹{item.price}</p>
                    <p className="text-xs text-gray-500">{item.lastOrdered}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}


        {/* Payment Options */}
        <section className="container py-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Payment Options
          </h2>
          <div className="flex gap-4">
            {paymentOptions.map((option) => (
              <Card
                key={option.id}
                className="flex-1 cursor-pointer hover:shadow-md transition-shadow"
              >
                <CardContent className="p-4 text-center">
                  <option.icon
                    className={`w-8 h-8 mx-auto mb-2 ${option.color}`}
                  />
                  <p className="text-sm font-medium text-gray-900">
                    {option.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* What's on Your Mind */}
        <section className="container py-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            What's on your mind?
          </h2>
          <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Card
                key={category.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleCategoryClick(category.id)}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <p className="text-xs font-medium text-gray-900">
                    {category.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Reorder Bottom Sheet */}
      <Sheet open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <SheetContent side="bottom" className="h-[80vh]">
          <SheetHeader>
            <SheetTitle>Customize Your Order</SheetTitle>
          </SheetHeader>
          {selectedItem && (
            <div className="py-4 space-y-4">
              <div className="flex gap-4">
                <div className="w-24 h-24 relative rounded-lg overflow-hidden">
                  <Image
                    src={selectedItem.images[0]}
                    alt={selectedItem.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{selectedItem.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {selectedItem.description}
                  </p>
                  <p className="text-lg font-bold text-orange-600">
                    ₹{selectedVariant?.price}
                  </p>
                </div>
              </div>

              {/* Variants */}
              {selectedItem.variants?.length > 1 && (
                <div>
                  <h4 className="font-medium mb-2">Size</h4>
                  <div className="space-y-2">
                    {selectedItem.variants.map((variant: any) => (
                      <div
                        key={variant.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{variant.name}</p>
                          <p className="text-sm text-gray-600">
                            ₹{variant.price}
                          </p>
                        </div>
                        <input
                          type="radio"
                          name="variant"
                          checked={selectedVariant?.id === variant.id}
                          onChange={() => setSelectedVariant(variant)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="flex items-center justify-between">
                <span className="font-medium">Quantity</span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="w-8 text-center">{quantity}</span>
                  <Button size="icon" onClick={() => setQuantity(quantity + 1)}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                className="w-full bg-orange-600 hover:bg-orange-700"
              >
                Add to Cart - ₹{(selectedVariant?.price || 0) * quantity}
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <FloatingCart />
      <BottomNavigation />
    </div>
  );
}