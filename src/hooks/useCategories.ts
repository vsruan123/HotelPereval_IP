import { useEffect, useState } from "react";

import { categoriesApi } from "../api/categories-api.ts";
import type { Category } from "../app/types.ts";

export const useCategories = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const controller = new AbortController();
        const loadCategories = async () => {
            try {
                const data = await categoriesApi.getAll(controller.signal);
                setCategories(data);
            } catch (error_) {
                const err = error_ as Error;
                if (err.name !== "AbortError") {
                    setError(err.message);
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
