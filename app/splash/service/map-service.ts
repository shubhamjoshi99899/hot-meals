// services/mapService.ts

import apiClient from "@/lib/api-client";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface SnapRoadResponse {
  status: string;
  results: {
    lat: number;
    lng: number;
    distance: number;
    snap_type: string;
    status: string;
    original_index: string;
  }[];
}

export interface RouteResponse {
  status: string;
  path: {
    lat: number;
    lng: number;
  }[];
  distance: number;
  duration: number;
}

export const snapToRoad = async (
  coords: Coordinates
): Promise<SnapRoadResponse> => {
  const res = await apiClient.get("/map/snap-road", {
    params: {
      lat: coords.lat,
      lng: coords.lng,
    },
  });
  return res.data;
};

export const getRoute = async (
  origin: Coordinates,
  destination: Coordinates
): Promise<RouteResponse> => {
  const res = await apiClient.get("/map/route", {
    params: {
      originLat: origin.lat,
      originLng: origin.lng,
      destLat: destination.lat,
      destLng: destination.lng,
    },
  });
  return res.data;
};

export const getNearbySearch = async (
  lat: Number,
  lng: Number
): Promise<any> => {
  const res = await apiClient.get("/map/nearby-search", {
    params: {
      lat: lat,
      lng: lng,
    },
  });
  return res.data;
};
