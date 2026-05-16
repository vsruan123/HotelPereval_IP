import { useEffect, useState } from "react";
import { citiesApi } from "../api/cities-api";
import type { City } from "../app/types";

export const useCities = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const loadCities = async () => {
      try {
        setError(null);
        setIsLoading(true);
        const data = await citiesApi.getAll(controller.signal);
        setCities(data);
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
    loadCities();
    return () => controller.abort();
  }, []);

  return { cities, isLoading, error };
};