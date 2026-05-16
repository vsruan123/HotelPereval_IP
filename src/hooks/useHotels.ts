import { useEffect, useState, useRef } from "react";
import { hotelsApi } from "../api/hotels-api";
import type { Hotel } from "../app/types";

export const useHotels = () => {
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string>();
    const abortControllerRef = useRef<AbortController | null>(null);

    const loadHotels = async (signal?: AbortSignal) => {
        try {
            setError(undefined);
            setIsLoading(true);
            console.log("Начинаем загрузку отелей...");
            const data = await hotelsApi.getAll(signal);
            console.log("Полученные данные:", data);
            console.log("Количество отелей:", data?.length);
            
            if (data && data.length > 0) {
                console.log("Первый отель:", data[0]);
                console.log("City первого отеля:", data[0].city);
                console.log("Category первого отеля:", data[0].category);
            }
            setHotels(data || []);
        } catch (error_) {
            const err = error_ as Error;
            if (err.name !== "AbortError") {
                setError(err.message);
                console.error("Ошибка загрузки:", err);
            }
        } finally {
            setIsLoading(false);
        }
    };

    const removeHotel = async (hotel: Hotel) => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        const controller = new AbortController();
        abortControllerRef.current = controller;

        try {
            setError(undefined);
            setIsLoading(true);
            await hotelsApi.delete(hotel.id!, controller.signal);
            await loadHotels(controller.signal);
        } catch (error_) {
            const err = error_ as Error;
            if (err.name !== "AbortError") {
                setError(err.message);
                console.error("Ошибка удаления:", err);
            }
            throw error_;
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        console.log("useHotels mounted");
        const controller = new AbortController();
        loadHotels(controller.signal);
        return () => {
            console.log("useHotels unmounted");
            controller.abort();
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    return { hotels, isLoading, error, removeHotel };
};