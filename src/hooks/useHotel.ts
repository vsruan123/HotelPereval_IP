import { useEffect, useState, useRef } from "react";

import { hotelsApi } from "../api/hotels-api.ts";
import type { Hotel, HotelEntry } from "../app/types.ts";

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
    const [isLoading, setIsLoading] = useState<boolean>(!!id);
    const [error, setError] = useState<string>();

    const abortControllerRef = useRef<AbortController | null>(null);

    const loadHotel = async (hotelId: string) => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        const controller = new AbortController();
        abortControllerRef.current = controller;

        try {
            setError(undefined);
            setIsLoading(true);
            const data: Hotel = await hotelsApi.get(hotelId, controller.signal);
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
        } catch (error_) {
            const err = error_ as Error;
            if (err.name !== "AbortError") {
                setError(err.message);
            }
        } finally {
            setIsLoading(false);
        }
    };

    const saveHotel = async (hotelData: HotelEntry) => {
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        const controller = new AbortController();
        abortControllerRef.current = controller;

        try {
            setError(undefined);
            setIsLoading(true);
            const dataToSave = {
                ...hotelData,
                price: Number(hotelData.price),
                rating: Number(hotelData.rating),
            };
            const savedHotel = await hotelsApi.save(dataToSave, controller.signal);
            return savedHotel;
        } catch (error_) {
            const err = error_ as Error;
            if (err.name !== "AbortError") {
                setError(err.message);
            }
            throw error_;
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!id) {
            setHotel(DEFAULT_HOTEL);
            setIsLoading(false);
            setError(undefined);
            return;
        }
        loadHotel(id);
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, [id]);

    return { hotel, isLoading, error, saveHotel };
};