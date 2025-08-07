import apiClient from "@/lib/api-client";

export interface Branch {
  id: string;
  name: string;
  location: string;
  address: string;
  lat: number;
  lng: number;
  isActive: boolean;
  deliveryRadius: number;
  minOrderValue: number;
  deliveryFee: number;
  estimatedDeliveryTime: number;
  createdAt: string;
  updatedAt: string;
}

export type BranchList = Branch[];

export const getBranches = async (): Promise<BranchList> => {
  const res = await apiClient.get("/branches");
  return res.data;
};
