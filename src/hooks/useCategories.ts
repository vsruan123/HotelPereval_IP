import { useEffect, useState } from "react";
import { categoriesApi } from "../api/categories-api";
import type { Category } from "../app/types";

export const useCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const loadCategories = async () => {
      try {
        setError(null);
        setIsLoading(true);
        const data = await categoriesApi.getAll(controller.signal);
        setCategories(data);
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
    loadCategories();
    return () => controller.abort();
  }, []);

  return { categories, isLoading, error };
};