"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Loader2 } from "lucide-react";
import { getNearbySearch, snapToRoad } from "./service/map-service";
import { useAppStore } from "@/lib/store";

export default function SplashPage() {
  const [locationStatus, setLocationStatus] = useState<
    "loading" | "found" | "error"
  >("loading");
  const [locationName, setLocationName] = useState("");
  const router = useRouter();
  const { setUserLocationDetails } = useAppStore();

  useEffect(() => {
    const initializeApp = async () => {
      const onboardingCompleted = localStorage.getItem("onboarding-completed");

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;

            const data = await getNearbySearch(latitude, longitude);
            console.log(data);
            setUserLocationDetails(data);
            setLocationName(data?.referencePlace?.description);
            setLocationStatus("found");

            setTimeout(() => {
              if (!onboardingCompleted) {
                router.push("/onboarding");
              } else {
                router.push("/branch-selection");
              }
            }, 2000);
          } catch (error) {
            console.error("Error in snap-road API:", error);
            setLocationStatus("error");
            setTimeout(() => router.push("/onboarding"), 1500);
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          setLocationStatus("error");
          setTimeout(() => router.push("/onboarding"), 1500);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    };

    initializeApp();
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 flex flex-col items-center justify-center text-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse" />
        <div className="absolute bottom-32 right-16 w-24 h-24 bg-white/10 rounded-full animate-pulse delay-300" />
        <div className="absolute top-1/2 right-8 w-16 h-16 bg-white/10 rounded-full animate-pulse delay-700" />
      </div>

      {/* Logo & Title */}
      <div className="relative z-10 mb-8">
        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center shadow-2xl mb-4 animate-bounce-gentle">
          <span className="text-orange-600 font-bold text-3xl">FE</span>
        </div>
        <h1 className="text-4xl font-bold text-center">HotMeals</h1>
        <p className="text-orange-100 text-center mt-2">
          Delicious food, delivered fast
        </p>
      </div>

      {/* Location Status */}
      <div className="relative z-10 text-center space-y-4">
        {locationStatus === "loading" && (
          <div className="flex items-center gap-3">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-orange-100">Detecting your location...</span>
          </div>
        )}

        {locationStatus === "found" && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-center gap-2 mb-2">
              <MapPin className="w-5 h-5 text-orange-200" />
              <span className="text-orange-100">Delivering to</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl px-6 py-3">
              <p className="font-semibold text-lg">{locationName}</p>
            </div>
          </div>
        )}

        {locationStatus === "error" && (
          <div className="text-orange-200 text-center">
            <MapPin className="w-5 h-5 mx-auto mb-2" />
            <p>Unable to detect location</p>
            <p className="text-xs text-orange-100">
              Please enable location access
            </p>
          </div>
        )}
      </div>

      {/* Loading Dots */}
      <div className="absolute bottom-20 flex gap-2">
        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse" />
        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse delay-150" />
        <div className="w-2 h-2 bg-white/60 rounded-full animate-pulse delay-300" />
      </div>
    </div>
  );
}
