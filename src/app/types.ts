export interface City {
    id: string;
    name: string;
}

export interface Category {
    id: string;
    name: string;
}

export interface Hotel {
    id?: string;
    name: string;
    cityId: string;
    categoryId: string;
    price: number;
    rating: number;
    description: string;
    image?: string;
    city?: City;
    category?: Category;
}
