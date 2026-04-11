import type { Category } from "../types/category";
import type { City } from "../types/city";
import type { Hotel } from "../types/hotel";
import { BaseApi } from "./base-api.ts";

class HotelsApi extends BaseApi<Hotel> {
    async getAll(): Promise<Hotel[]> {
        try {
            const [hotelsRes, citiesRes, categoriesRes] = await Promise.all([
                fetch(this.baseUrl),
                fetch("http://localhost:5174/cities"),
                fetch("http://localhost:5174/categories"),
            ]);

            if (!hotelsRes.ok || !citiesRes.ok || !categoriesRes.ok) {
                throw new Error("Ошибка загрузки данных");
            }

            const hotels: Hotel[] = await hotelsRes.json();
            const cities: City[] = await citiesRes.json();
            const categories: Category[] = await categoriesRes.json();

            return hotels.map((hotel) => ({
                ...hotel,
                city: cities.find((city) => city.id === hotel.cityId),
                category: categories.find((category) => category.id === hotel.categoryId),
            }));
        } catch (error) {
            console.error("Ошибка загрузки отелей:", error);
            return [];
        }
    }
}

export const hotelsApi = new HotelsApi("hotels");
