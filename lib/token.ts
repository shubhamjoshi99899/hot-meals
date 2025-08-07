// lib/token.ts
export const getAccessToken = () => localStorage.getItem("admin_access_token");
export const setAccessToken = (token: string) =>
  localStorage.setItem("user_access_token", token);
export const removeAccessToken = () =>
  localStorage.removeItem("user_access_token");
