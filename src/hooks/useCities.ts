import { useEffect, useState } from "react";

import { citiesApi } from "../api/cities-api.ts";
import type { City } from "../app/types.ts";

export const useCities = () => {
    const [cities, setCities] = useState<City[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>();

    useEffect(() => {
        const controller = new AbortController();
        const loadCities = async () => {
            try {
                const data = await citiesApi.getAll(controller.signal);
                setCities(data);
            } catch (error_) {
                const err = error_ as Error;
                if (err.name !== "AbortError") {
                    setError(err.message);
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
