import apiClient from "@/lib/api-client";
import { setAccessToken } from "@/lib/token";

export const sendOTP = async (phone: string) => {
  const res = await apiClient.post("/auth/request-otp", { phone });
  return res.data;
};

export const verifyOTP = async (phone: string, otp: string) => {
  const res = await apiClient.post("/auth/verify-otp", { phone, otp });
  const { accessToken } = res.data;
  if (accessToken) {
    setAccessToken(accessToken);
  }
  return res.data;
};