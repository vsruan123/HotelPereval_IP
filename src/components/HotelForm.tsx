import React, { useState, type ChangeEvent } from "react";
import { Link, useLocation } from "react-router-dom";

import { STATUS, type StatusType } from "../app/form-utils";
import type { Category, City, HotelEntry } from "../app/types";
import { DEFAULT_HOTEL } from "../hooks/useHotel";

interface HotelFormProps {
    data: HotelEntry;
    cities: City[];
    categories: Category[];
    isLoading: boolean;
    error: string | null | undefined;
    onSave: (hotel: HotelEntry) => Promise<void>;
}

const REQ_FIELDS = Object.keys(DEFAULT_HOTEL) as (keyof HotelEntry)[];

export const HotelForm = ({ data, cities, categories, isLoading, error, onSave }: HotelFormProps) => {
    const location = useLocation();
    const [hotel, setHotel] = useState<HotelEntry>(data);
    const [status, setStatus] = useState<StatusType>(
        location.state?.success ? STATUS.success : STATUS.typing
    );

    const isSuccess = status === STATUS.success;
    const isSubmitting = status === STATUS.submitting;
    const isEmpty = REQ_FIELDS.some((field) => !hotel[field]?.toString().trim());
    const isSaveDisabled = isSubmitting || isEmpty;

    const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        event.stopPropagation();
        setStatus(STATUS.submitting);
        try {
            const hotelToSave = {
                ...hotel,
                price: Number(hotel.price),
                rating: Number(hotel.rating),
            };
            await onSave(hotelToSave);
            setStatus(STATUS.success);
        } catch {
            setStatus(STATUS.typing);
        }
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        if (status === STATUS.success) setStatus(STATUS.typing);
        const { name, value } = event.target;
        setHotel((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <form className="card my-2 p-2" onSubmit={handleSave}>
            {isLoading && !isSubmitting && <h5>Загрузка данных</h5>}
            {error && <h5 className="error">{error}</h5>}
            {isSuccess && <h5>Отель успешно сохранен</h5>}
            
            <fieldset disabled={isSubmitting || isLoading} className="border-0 p-0">
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Название отеля *</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        className="form-control"
                        value={hotel.name || ""}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="cityId" className="form-label">Город *</label>
                        <select
                            id="cityId"
                            name="cityId"
                            className="form-select"
                            value={hotel.cityId || ""}
                            onChange={handleChange}
                            required
                        >
                            <option value="">{isLoading ? "Загрузка" : "Выберите город"}</option>
                            {cities.map((city) => (
                                <option key={city.id} value={city.id}>{city.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="col-md-6 mb-3">
                        <label htmlFor="categoryId" className="form-label">Категория *</label>
                        <select
                            id="categoryId"
                            name="categoryId"
                            className="form-select"
                            value={hotel.categoryId || ""}
                            onChange={handleChange}
                            required
                        >
                            <option value="">{isLoading ? "Загрузка" : "Выберите категорию"}</option>
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>{category.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="price" className="form-label">Цена (руб/сутки) *</label>
                        <input
                            id="price"
                            name="price"
                            type="number"
                            className="form-control"
                            value={hotel.price || 0}
                            onChange={handleChange}
                            required
                            min="0"
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label htmlFor="rating" className="form-label">Рейтинг</label>
                        <select
                            id="rating"
                            name="rating"
                            className="form-select"
                            value={hotel.rating || 1}
                            onChange={handleChange}
                        >
                            <option value={1}>1 звезда</option>
                            <option value={2}>2 звезды</option>
                            <option value={3}>3 звезды</option>
                            <option value={4}>4 звезды</option>
                            <option value={5}>5 звезд</option>
                        </select>
                    </div>
                </div>

                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Описание *</label>
                    <textarea
                        id="description"
                        name="description"
                        className="form-control"
                        rows={3}
                        value={hotel.description || ""}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-3">
                    <label htmlFor="image" className="form-label">URL изображения</label>
                    <input
                        id="image"
                        name="image"
                        type="text"
                        className="form-control"
                        value={hotel.image || ""}
                        onChange={handleChange}
                    />
                </div>
            </fieldset>

            <div className="mt-3">
                <button type="submit" className="btn btn-primary me-2" disabled={isSaveDisabled || isLoading}>
                    {isSubmitting ? "Сохранение..." : "Сохранить"}
                </button>
                <Link to="/catalog" className="btn btn-secondary">Отмена</Link>
            </div>
        </form>
    );
};