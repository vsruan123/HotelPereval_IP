import type { City } from "../types/city";
import type { Hotel } from "../types/hotel";
import { BaseApi } from "./base-api.ts";

class HotelsApi extends BaseApi<Hotel> {
    async getAll(): Promise<Hotel[]> {
        try {
            const [hotelsRes, citiesRes] = await Promise.all([
                fetch(this.baseUrl),
                fetch("http://localhost:5174/cities"),
            ]);

            if (!hotelsRes.ok || !citiesRes.ok) {
                throw new Error("Ошибка загрузки данных");
            }

            const hotels: Hotel[] = await hotelsRes.json();
            const cities: City[] = await citiesRes.json();

            return hotels.map((hotel) => ({
                ...hotel,
                city: cities.find((city) => city.id === hotel.cityId),
            }));
        } catch (error) {
            console.error("Ошибка загрузки отелей:", error);
            return [];
        }
    }
}

export const hotelsApi = new HotelsApi("hotels");
