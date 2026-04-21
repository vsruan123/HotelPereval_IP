import { useState, useEffect } from "react";

import type { Hotel, City, Category } from "../app/types";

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
    const [editingHotel, setEditingHotel] = useState<Hotel>();
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem("hotels");
        if (stored) {
            setHotels(JSON.parse(stored));
        } else {
            setHotels(DEFAULT_HOTELS);
        }
    }, []);

    useEffect(() => {
        if (hotels.length > 0) {
            localStorage.setItem("hotels", JSON.stringify(hotels));
        }
    }, [hotels]);

    const addHotel = (hotel: Hotel) => {
        const city = cities.find((c) => c.id === hotel.cityId);
        const category = categories.find((c) => c.id === hotel.categoryId);

        const newId = Date.now().toString();

        const newHotel: Hotel = {
            ...hotel,
            id: newId,
            city: city,
            category: category,
        };

        setHotels((prev) => [...prev, newHotel]);
        setIsFormOpen(false);
        setEditingHotel(undefined);
    };

    const updateHotel = (hotel: Hotel) => {
        const city = cities.find((c) => c.id === hotel.cityId);
        const category = categories.find((c) => c.id === hotel.categoryId);
        const fullHotel = { ...hotel, city, category };
        setHotels((prev) => prev.map((h) => (h.id === hotel.id ? fullHotel : h)));
        setIsFormOpen(false);
        setEditingHotel(undefined);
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

    const saveHotel = (hotel: Hotel) => {
        if (hotel.id) {
            updateHotel(hotel);
        } else {
            addHotel(hotel);
        }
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
