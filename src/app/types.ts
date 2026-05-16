export interface BaseEntity {
  id: string;
}

export interface City extends BaseEntity {
  name: string;
}

export interface Category extends BaseEntity {
  name: string;
}

export interface HotelFields {
  name: string;
  cityId: string;
  categoryId: string;
  price: number;
  rating: number;
  description: string;
  image?: string;
}

export interface Hotel extends HotelFields, BaseEntity {
  city?: City;
  category?: Category;
}

export interface HotelEntry extends Partial<HotelFields> {
  id?: string;
}

export const STATUS = {
  typing: "typing",
  success: "success",
  error: "error",
  submitting: "submitting",
  loading: "loading",
} as const;

export type StatusType = (typeof STATUS)[keyof typeof STATUS];