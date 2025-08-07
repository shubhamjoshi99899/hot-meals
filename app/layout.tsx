import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/components/providers/auth-provider";
import { PWAInstallPrompt } from "@/components/pwa/install-prompt";
import { AppInitializer } from "@/components/providers/app-initializer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FoodieExpress - Premium Food Delivery",
  description:
    "Order delicious food from your favorite restaurants with real-time tracking",
  manifest: "/manifest.json",
  themeColor: "#FF6B35",
  viewport:
    "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FoodieExpress",
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="FoodieExpress" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className={inter.className}>
        <AuthProvider>
          <AppInitializer>{children}</AppInitializer>
          <PWAInstallPrompt />
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
