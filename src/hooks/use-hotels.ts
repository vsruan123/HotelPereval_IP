import { useEffect, useState } from "react";

import type { Category, City, Hotel } from "../app/types";

const DEFAULT_HOTELS: Hotel[] = [
    {
        id: "1",
        name: "Морской Бриз",
        cityId: "2",
        categoryId: "2",
        price: 5000,
        rating: 4,
        description: "5 минут до моря! Отличный отель!",
        image: "images/морской бриз.webp",
        city: { id: "2", name: "Сочи" },
        category: { id: "2", name: "Стандарт" },
    },
    {
        id: "2",
        name: "Космос",
        cityId: "1",
        categoryId: "1",
        price: 3500,
        rating: 3,
        description: "Вид на ВДНХ! Скидки на семейные номера.",
        image: "images/космос.jpg",
        city: { id: "1", name: "Москва" },
        category: { id: "1", name: "Эконом" },
    },
    {
        id: "3",
        name: "Kamala Dream",
        cityId: "3",
        categoryId: "3",
        price: 9000,
        rating: 5,
        description: "Лучший отель Тайланда!",
        image: "images/Тайланд.jpg",
        city: { id: "3", name: "Паттайя" },
        category: { id: "3", name: "Люкс" },
    },
];

const DEFAULT_CITIES: City[] = [
    { id: "1", name: "Москва" },
    { id: "2", name: "Сочи" },
    { id: "3", name: "Паттайя" },
];

const DEFAULT_CATEGORIES: Category[] = [
    { id: "1", name: "Эконом" },
    { id: "2", name: "Стандарт" },
    { id: "3", name: "Люкс" },
];

export const useHotels = () => {
    const [hotels, setHotels] = useState<Hotel[]>([]);
    const [cities] = useState<City[]>(DEFAULT_CITIES);
    const [categories] = useState<Category[]>(DEFAULT_CATEGORIES);
    const [editingHotel, setEditingHotel] = useState<Hotel | undefined>();
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("hotels");
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                const hotelsWithRelations = parsed.map((hotel: Hotel) => ({
                    ...hotel,
                    city: DEFAULT_CITIES.find((c) => c.id === hotel.cityId),
                    category: DEFAULT_CATEGORIES.find((c) => c.id === hotel.categoryId),
                }));
                setHotels(hotelsWithRelations);
            } catch {
                setHotels(DEFAULT_HOTELS);
            }
        } else {
            setHotels(DEFAULT_HOTELS);
        }
    }, []);

    useEffect(() => {
        if (hotels.length > 0) {
            const hotelsToStore = hotels.map(({ city: _city, category: _category, ...rest }) => rest);
            localStorage.setItem("hotels", JSON.stringify(hotelsToStore));
        }
    }, [hotels]);

    const addHotel = (hotelData: Omit<Hotel, "id">) => {
        const city = cities.find((c) => c.id === hotelData.cityId);
        const category = categories.find((c) => c.id === hotelData.categoryId);
        const newId = Date.now().toString();

        const newHotel: Hotel = {
            ...hotelData,
            id: newId,
            city,
            category,
        };

        setHotels((prev) => [...prev, newHotel]);
        setIsFormOpen(false);
        setEditingHotel(undefined);
    };

    const updateHotel = (hotelData: Hotel) => {
        const city = cities.find((c) => c.id === hotelData.cityId);
        const category = categories.find((c) => c.id === hotelData.categoryId);

        const updatedHotel: Hotel = {
            ...hotelData,
            city,
            category,
        };

        setHotels((prev) => prev.map((hotel) => (hotel.id === hotelData.id ? updatedHotel : hotel)));
        setIsFormOpen(false);
        setEditingHotel(undefined);
    };

    const saveHotel = (hotelData: Hotel) => {
        if (hotelData.id) {
            updateHotel(hotelData);
        } else {
            addHotel(hotelData);
        }
    };

    const deleteHotel = (id: string) => {
        setHotels((prev) => prev.filter((hotel) => hotel.id !== id));
    };

    const openCreateForm = () => {
        setEditingHotel(undefined);
        setIsFormOpen(true);
    };

    const openEditForm = (hotel: Hotel) => {
        setEditingHotel(hotel);
        setIsFormOpen(true);
    };

    const closeForm = () => {
        setEditingHotel(undefined);
        setIsFormOpen(false);
    };

    return {
        hotels,
        cities,
        categories,
        editingHotel,
        isFormOpen,
        saveHotel,
        deleteHotel,
        openCreateForm,
        openEditForm,
        closeForm,
    };
};
