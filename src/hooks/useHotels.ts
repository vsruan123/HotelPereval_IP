import { useEffect, useState } from "react";
import { hotelsApi } from "../api/hotels-api";
import type { Hotel } from "../app/types";

export const useHotels = () => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHotels = async (signal?: AbortSignal) => {
    try {
      setError(null);
      setIsLoading(true);
      const data = await hotelsApi.getAll(signal);
      setHotels(data);
    } catch (err) {
      const error = err as Error;
      if (error.name !== "AbortError") {
        console.error(error.message);
        setError(error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const removeHotel = async (hotel: Hotel) => {
    try {
      setError(null);
      setIsLoading(true);
      await hotelsApi.delete(hotel.id);
      await loadHotels();
    } catch (err) {
      const error = err as Error;
      console.error(error.message);
      setError(error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadHotels(controller.signal);
    return () => controller.abort();
  }, []);

  return { hotels, isLoading, error, removeHotel, loadHotels };
};