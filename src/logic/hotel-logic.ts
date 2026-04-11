import { citiesApi } from "../api/cities-api.ts";
import { categoriesApi } from "../api/categories-api.ts";
import { hotelsApi } from "../api/hotels-api.ts";
import type { AppState } from "../types/app-state";
import type { Hotel } from "../types/hotel";

export const createHotelActions = (state: AppState, render: () => void) => ({
    handleInit: async () => {
        try {
            const [hotels, cities, categories] = await Promise.all([
                hotelsApi.getAll(),
                citiesApi.getAll(),
                categoriesApi.getAll(),
            ]);
            state.hotels = hotels;
            state.cities = cities;
            state.categories = categories;
        } catch (error) {
            console.error("Ошибка при загрузке:", error);
        }
        render();
    },

    handleCreate: () => {
        state.editingHotel = undefined;
        state.isFormOpen = true;
        render();
    },

    handleEdit: (hotel: Hotel) => {
        state.editingHotel = hotel;
        state.isFormOpen = true;
        render();
    },

    handleEditCancel: () => {
        state.editingHotel = undefined;
        state.isFormOpen = false;
        render();
    },

    handleDelete: (id: string) => {
        state.idToDelete = id;
        state.isConfirmOpen = true;
        render();
    },

    handleDeleteCancel: () => {
        state.idToDelete = undefined;
        state.isConfirmOpen = false;
        render();
    },

    handleDeleteConfirm: async () => {
        if (!state.idToDelete) return;
        try {
            await hotelsApi.delete(state.idToDelete);
            state.hotels = state.hotels.filter((hotel) => hotel.id !== state.idToDelete);
        } catch (error) {
            console.error("Ошибка при удалении:", error);
        } finally {
            state.idToDelete = undefined;
            state.isConfirmOpen = false;
            render();
        }
    },

    handleSave: async (dataToSave: Hotel) => {
        if (!dataToSave) return;
        try {
            const saved = await hotelsApi.save(dataToSave);

            const cityInfo = state.cities.find((city) => city.id === saved.cityId);
            const categoryInfo = state.categories.find((category) => category.id === saved.categoryId);

            const fullHotel = { ...saved, city: cityInfo, category: categoryInfo };

            state.hotels = dataToSave.id
                ? state.hotels.map((h) => (h.id === saved.id ? fullHotel : h))
                : [...state.hotels, fullHotel];
        } catch (error) {
            console.error("Ошибка при сохранении:", error);
        } finally {
            state.editingHotel = undefined;
            state.isFormOpen = false;
            render();
        }
    },
});
