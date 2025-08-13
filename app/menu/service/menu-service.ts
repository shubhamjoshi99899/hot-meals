import apiClient from "@/lib/api-client";
import { MenuItem } from "@/lib/store";

export const getMenuItemsByBranch = async (
  branchId: string
): Promise<MenuItem[]> => {
  const res = await apiClient.get(`/menu/branch/${branchId}`);
  return res.data;
};