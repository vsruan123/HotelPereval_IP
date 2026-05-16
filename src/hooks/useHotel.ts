import { useEffect, useState } from "react";
import { hotelsApi } from "../api/hotels-api";
import type { HotelEntry, StatusType } from "../app/types";
import { STATUS } from "../app/types";

export const DEFAULT_HOTEL: HotelEntry = {
  name: "",
  cityId: "",
  categoryId: "",
  price: 0,
  rating: 1,
  description: "",
  image: "",
};

export const useHotel = (id?: string) => {
  const [hotel, setHotel] = useState<HotelEntry>(DEFAULT_HOTEL);
  const [isLoading, setIsLoading] = useState(!!id);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<StatusType>(STATUS.typing);

  const loadHotel = async (hotelId: string, signal?: AbortSignal) => {
    try {
      setError(null);
      setIsLoading(true);
      const data = await hotelsApi.get(hotelId, signal);
      const entry: HotelEntry = {
        id: data.id,
        name: data.name,
        cityId: data.cityId,
        categoryId: data.categoryId,
        price: data.price,
        rating: data.rating,
        description: data.description,
        image: data.image,
      };
      setHotel(entry);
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

  const saveHotel = async (hotelData: HotelEntry) => {
    try {
      setError(null);
      setStatus(STATUS.submitting);
      const savedHotel = await hotelsApi.save(hotelData);
      setStatus(STATUS.success);
      return savedHotel;
    } catch (err) {
      const error = err as Error;
      console.error(error.message);
      setError(error.message);
      setStatus(STATUS.error);
      throw error;
    } finally {
      setStatus(STATUS.typing);
    }
  };

  useEffect(() => {
    if (!id) {
      setHotel(DEFAULT_HOTEL);
      setError(null);
      setIsLoading(false);
      return;
    }
    const controller = new AbortController();
    loadHotel(id, controller.signal);
    return () => controller.abort();
  }, [id]);

  return { hotel, isLoading, error, status, saveHotel, setStatus };
};