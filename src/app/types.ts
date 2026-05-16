export interface BaseEntity {
    id?: string;
}

export interface City extends BaseEntity {
    name: string;
}

export interface Category extends BaseEntity {
    name: string;
}

export interface Hotel extends BaseEntity {
    name: string;
    cityId: string;
    categoryId: string;
    price: number;
    rating: number;
    description: string;
    image?: string;
    city: City;
    category: Category;
}

export interface HotelEntry extends BaseEntity {
    name: string;
    cityId: string;
    categoryId: string;
    price: number;
    rating: number;
    description: string;
    image?: string;
}
