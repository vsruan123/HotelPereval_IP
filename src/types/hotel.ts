import type { City } from "./city";
import type { Category } from "./category";

export interface Hotel {
    id?: string;
    name: string;
    cityId: string;
    price: number;
    rating: number;
    description: string;
    image?: string;
    city?: City;
    category?: Category;
}
