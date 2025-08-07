import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  phone: string;
  name?: string;
  email?: string;
  addresses: Address[];
  referralCode: string;
  referredBy?: string;
}

export interface Address {
  id: string;
  type: "home" | "work" | "other";
  address: string;
  landmark?: string;
  lat: number;
  lng: number;
  isDefault: boolean;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  isActive: boolean;
  deliveryRadius: number; // in km
  minOrderValue: number;
  deliveryFee: number;
  estimatedDeliveryTime: number; // in minutes
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  branchId: string;
  images: string[];
  isVeg: boolean;
  isAvailable: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  isRecommended?: boolean;
  tags: string[];
  variants: PriceVariant[];
  addons: Addon[];
  nutritionInfo?: NutritionInfo;
}

export interface PriceVariant {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  size?: string;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
  isRequired: boolean;
  maxQuantity: number;
  options?: AddonOption[];
}

export interface AddonOption {
  id: string;
  name: string;
  price: number;
}

export interface NutritionInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface CartItem {
  menuItemId: string;
  variantId: string;
  quantity: number;
  addons: { [addonId: string]: { optionId?: string; quantity: number } };
  specialInstructions?: string;
}

export interface Order {
  id: string;
  userId: string;
  branchId: string;
  items: CartItem[];
  deliveryAddress: Address;
  status: OrderStatus;
  totalAmount: number;
  deliveryFee: number;
  taxes: number;
  discount: number;
  couponCode?: string;
  paymentMethod: "cod" | "upi" | "card";
  createdAt: string;
  scheduledFor?: string;
  estimatedDelivery: string;
  driverInfo?: DriverInfo;
  trackingUpdates: TrackingUpdate[];
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "preparing"
  | "ready"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export interface DriverInfo {
  id: string;
  name: string;
  phone: string;
  rating: number;
  vehicleNumber: string;
  currentLat?: number;
  currentLng?: number;
}

export interface TrackingUpdate {
  status: OrderStatus;
  timestamp: string;
  message: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: "percentage" | "fixed" | "delivery";
  discount: number;
  minOrderValue: number;
  maxDiscount?: number;
  validFrom: string;
  validTill: string;
  usageLimit?: number;
  usedCount: number;
  applicableBranches: string[];
  isActive: boolean;
}

interface AppState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;

  // Location & Branch
  selectedBranch: Branch | null;
  userLocation: { lat: number; lng: number } | null;

  // Menu & Cart
  cart: CartItem[];
  cartBranchId: string | null;

  // UI State
  showVegOnly: boolean;
  searchQuery: string;
  selectedCategory: string | null;
  userLocationDetails: {
    location: string;
    coordinates: { lat: number; lng: number };
    referencePlace: { description: string; distance: number };
  } | null;

  // Actions
  setUser: (user: User | null) => void;
  setSelectedBranch: (branch: Branch) => void;
  setUserLocation: (location: { lat: number; lng: number }) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string, variantId: string) => void;
  setUserLocationDetails: (
    location: {
      location: string;
      coordinates: { lat: number; lng: number };
      referencePlace: { description: string; distance: number };
    } | null
  ) => void;
  updateCartItem: (
    itemId: string,
    variantId: string,
    updates: Partial<CartItem>
  ) => void;
  clearCart: () => void;
  setShowVegOnly: (show: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      selectedBranch: null,
      userLocation: null,
      userLocationDetails: null,
      cart: [],
      cartBranchId: null,
      showVegOnly: false,
      searchQuery: "",
      selectedCategory: null,

      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),

      setSelectedBranch: (branch) => {
        const { cart, cartBranchId } = get();
        // Clear cart if switching branches
        if (cartBranchId && cartBranchId !== branch.id && cart.length > 0) {
          set({ selectedBranch: branch, cart: [], cartBranchId: branch.id });
        } else {
          set({ selectedBranch: branch, cartBranchId: branch.id });
        }
      },

      setUserLocationDetails: (details) =>
        set({ userLocationDetails: details }),

      setUserLocation: (location) => set({ userLocation: location }),

      addToCart: (newItem) => {
        const { cart, cartBranchId } = get();
        const existingIndex = cart.findIndex(
          (item) =>
            item.menuItemId === newItem.menuItemId &&
            item.variantId === newItem.variantId &&
            JSON.stringify(item.addons) === JSON.stringify(newItem.addons)
        );

        if (existingIndex >= 0) {
          const updatedCart = [...cart];
          updatedCart[existingIndex].quantity += newItem.quantity;
          set({ cart: updatedCart });
        } else {
          set({ cart: [...cart, newItem] });
        }
      },

      removeFromCart: (itemId, variantId) => {
        const { cart } = get();
        set({
          cart: cart.filter(
            (item) =>
              !(item.menuItemId === itemId && item.variantId === variantId)
          ),
        });
      },

      updateCartItem: (itemId, variantId, updates) => {
        const { cart } = get();
        set({
          cart: cart.map((item) =>
            item.menuItemId === itemId && item.variantId === variantId
              ? { ...item, ...updates }
              : item
          ),
        });
      },

      clearCart: () => set({ cart: [] }),

      setShowVegOnly: (show) => set({ showVegOnly: show }),

      setSearchQuery: (query) => set({ searchQuery: query }),

      setSelectedCategory: (category) => set({ selectedCategory: category }),
    }),
    {
      name: "foodie-express-store",
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        selectedBranch: state.selectedBranch,
        cart: state.cart,
        cartBranchId: state.cartBranchId,
        showVegOnly: state.showVegOnly,
        userLocationDetails: state.userLocationDetails,
      }),
    }
  )
);
