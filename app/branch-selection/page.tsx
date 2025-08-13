"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Clock,
  MapPin,
  Star,
  Percent,
  Utensils,
  ArrowRight,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";

import Image from "next/image";
import { getBranches, Branch } from "./service/branch-service";
import { toast } from "sonner";

export default function BranchSelectionPage() {
  const [selectedBranchId, setSelectedBranchId] = useState<string | null>(null);
  const { setSelectedBranch: setStoreBranch } = useAppStore();
  const [branchDetails, setBranchDetails] = useState<Branch[]>([]);
  const router = useRouter();

  const fetchBranches = async () => {
    try {
      const data = await getBranches();
      const branchesWithPlaceholders = data.map((branch, index) => ({
        ...branch,
        image:
          index % 2 === 0
            ? "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
            : "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg",
        specialties:
          index % 2 === 0
            ? ["Pav Bhaji", "Tandoori Rolls", "Momos", "Masala Chai"]
            : ["Margherita Pizza", "Alfredo Pasta", "Burgers", "Kulhad Pizza"],
        offers:
          index % 2 === 0
            ? ["20% off on first order", "Free delivery above ₹199"]
            : ["Buy 1 Get 1 on Pizza", "30% off on combos"],
        rating: index % 2 === 0 ? 4.5 : 4.7,
        menuCount: index % 2 === 0 ? 45 : 38,
        isPopular: index % 2 === 0,
        isNew: index % 2 !== 0,
      }));
      setBranchDetails(branchesWithPlaceholders);
    } catch (error) {
      console.error("Failed to fetch branches", error);
      toast.error("Could not load branches. Please try again later.");
    }
  };

  const handleBranchSelect = (branchId: string) => {
    const branch = branchDetails.find((b) => b.id === branchId);
    if (branch) {
      setStoreBranch(branch);
      router.push("/");
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container py-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              Choose Your Branch
            </h1>
            <p className="text-gray-600">
              Select the nearest branch to start ordering
            </p>
          </div>
        </div>
      </div>

      {/* Branch Cards */}
      <div className="container py-8 space-y-6">
        {branchDetails.map((branch: any) => (
          <Card
            key={branch.id}
            className={`overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
              selectedBranchId === branch.id
                ? "ring-2 ring-orange-500 shadow-lg"
                : ""
            }`}
            onClick={() => setSelectedBranchId(branch.id)}
          >
            <div className="relative">
              {/* Branch Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={branch.image}
                  alt={branch.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {branch.isPopular && (
                    <Badge className="bg-orange-500 text-white">
                      <Star className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                  {branch.isNew && (
                    <Badge className="bg-blue-500 text-white">New</Badge>
                  )}
                </div>

                {/* Branch Info Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white text-xl font-bold mb-1">
                    {branch.name}
                  </h3>
                  <p className="text-orange-200 text-sm">{branch.location}</p>
                </div>
              </div>

              <CardContent className="p-6">
                {/* Stats Row */}
                <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium">{branch.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{branch.estimatedDeliveryTime} mins</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{branch.deliveryRadius}km</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Utensils className="w-4 h-4" />
                    <span>{branch.menuCount} items</span>
                  </div>
                </div>

                {/* Specialties */}
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">
                    Popular Items
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {branch?.specialties?.map((item: any, index: any) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="text-xs"
                      >
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Offers */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-1">
                    <Percent className="w-4 h-4 text-green-600" />
                    Current Offers
                  </h4>
                  <div className="space-y-1">
                    {branch?.offers?.map((offer: any, index: any) => (
                      <div
                        key={index}
                        className="text-sm text-green-700 bg-green-50 px-3 py-1 rounded-full"
                      >
                        {offer}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Select Button */}
                <Button
                  onClick={() => handleBranchSelect(branch.id)}
                  className="w-full bg-orange-600 hover:bg-orange-700 h-12 text-lg font-semibold rounded-xl"
                >
                  Order From Here
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center py-8 text-gray-500 text-sm">
        <p>You can change your branch anytime from the home screen</p>
      </div>
    </div>
  );
}