"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ArrowLeft,
  MapPin,
  Home,
  Briefcase,
  Plus,
  Edit,
  Trash2,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";
import Link from "next/link";

type AddressType = "home" | "work" | "other";

interface Address {
  id: string;
  type: any;
  address: string;
  landmark: string;
  isDefault: boolean;
}

const mockAddresses = [
  {
    id: "1",
    type: "home" as const,
    address: "Sai Pawan Estate, Kachiguda, Hyderabad",
    landmark: "Near Metro Station",
    isDefault: true,
  },
  {
    id: "2",
    type: "work" as const,
    address: "Cyber Towers, HITEC City, Hyderabad",
    landmark: "Tower B, 5th Floor",
    isDefault: false,
  },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>(mockAddresses);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [editingAddress, setEditingAddress] = useState<any>(null);
  const [formData, setFormData] = useState<{
    type: "home" | "work" | "other" | string;
    address: string;
    landmark: string;
  }>({
    type: "home",
    address: "",
    landmark: "",
  });

  const handleSaveAddress = () => {
    if (!formData.address.trim()) {
      toast.error("Please enter a valid address");
      return;
    }

    if (editingAddress) {
      setAddresses(
        addresses?.map((addr) =>
          addr.id === editingAddress.id ? { ...addr, ...formData } : addr
        )
      );
      toast.success("Address updated successfully");
    } else {
      const newAddress = {
        id: Date.now().toString(),
        ...formData,
        isDefault: addresses.length === 0,
      };
      setAddresses([...addresses, newAddress]);
      toast.success("Address added successfully");
    }

    setFormData({ type: "home", address: "", landmark: "" });
    setIsAddingAddress(false);
    setEditingAddress(null);
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter((addr) => addr.id !== id));
    toast.success("Address deleted successfully");
  };

  const handleSetDefault = (id: string) => {
    setAddresses(
      addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      }))
    );
    toast.success("Default address updated");
  };

  const getAddressIcon = (type: string) => {
    switch (type) {
      case "home":
        return Home;
      case "work":
        return Briefcase;
      default:
        return MapPin;
    }
  };

  const getAddressLabel = (type: string) => {
    switch (type) {
      case "home":
        return "Home";
      case "work":
        return "Work";
      default:
        return "Other";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/profile">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-xl font-semibold">Manage Addresses</h1>
            </div>
            <Sheet open={isAddingAddress} onOpenChange={setIsAddingAddress}>
              <SheetTrigger asChild>
                <Button className="bg-orange-600 hover:bg-orange-700">
                  <Plus className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[80vh]">
                <SheetHeader>
                  <SheetTitle>Add New Address</SheetTitle>
                </SheetHeader>
                <div className="py-6 space-y-4">
                  <div>
                    <Label>Address Type</Label>
                    <RadioGroup
                      value={formData.type}
                      onValueChange={(value) =>
                        setFormData({ ...formData, type: value })
                      }
                      className="flex gap-4 mt-2"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="home" id="home" />
                        <Label htmlFor="home">Home</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="work" id="work" />
                        <Label htmlFor="work">Work</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other">Other</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div>
                    <Label htmlFor="address">Complete Address</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      placeholder="Enter your complete address"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="landmark">Landmark (Optional)</Label>
                    <Input
                      id="landmark"
                      value={formData.landmark}
                      onChange={(e) =>
                        setFormData({ ...formData, landmark: e.target.value })
                      }
                      placeholder="Nearby landmark"
                      className="mt-1"
                    />
                  </div>

                  <Button
                    onClick={handleSaveAddress}
                    className="w-full bg-orange-600 hover:bg-orange-700"
                  >
                    Save Address
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="container py-6 space-y-4">
        {addresses.map((address) => {
          const IconComponent = getAddressIcon(address.type);

          return (
            <Card key={address.id} className="relative">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <IconComponent className="w-5 h-5 text-orange-600" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">
                        {getAddressLabel(address.type)}
                      </h3>
                      {address.isDefault && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-gray-600 text-sm mb-1">
                      {address.address}
                    </p>
                    {address.landmark && (
                      <p className="text-gray-500 text-xs">
                        {address.landmark}
                      </p>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setEditingAddress(address);
                        setFormData({
                          type: address.type,
                          address: address.address,
                          landmark: address.landmark || "",
                        });
                        setIsAddingAddress(true);
                      }}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteAddress(address.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {!address.isDefault && (
                  <div className="mt-3 pt-3 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSetDefault(address.id)}
                    >
                      Set as Default
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}

        {addresses.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No addresses saved
            </h3>
            <p className="text-gray-600 mb-6">
              Add your first address to get started
            </p>
            <Button
              onClick={() => setIsAddingAddress(true)}
              className="bg-orange-600 hover:bg-orange-700"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Address
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
