import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { Category, City, Hotel } from "../app/types";

interface HotelFormProps {
    hotel: Hotel | undefined;
    cities: City[];
    categories: Category[];
    isOpen: boolean;
    onSave: (hotel: Hotel) => void;
    onCancel: () => void;
}

const emptyHotel = {
    name: "",
    cityId: "",
    categoryId: "",
    price: 0,
    rating: 1,
    description: "",
    image: "",
};

export const HotelForm = ({ hotel, cities, categories, isOpen, onSave, onCancel }: HotelFormProps) => {
    const [formData, setFormData] = useState<Hotel>(emptyHotel);
    const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
        if (isOpen) {
            if (hotel) {
                setFormData(hotel);
            } else {
                setFormData(emptyHotel);
            }
            setErrors({});
        }
    }, [hotel, isOpen]);

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validate = (): boolean => {
        const newErrors: Record<string, string> = {};
        if (!formData.name.trim()) newErrors.name = "Введите название отеля";
        if (!formData.cityId) newErrors.cityId = "Выберите город";
        if (!formData.categoryId) newErrors.categoryId = "Выберите категорию";
        if (formData.price <= 0) newErrors.price = "Цена должна быть больше 0";
        if (!formData.description.trim()) newErrors.description = "Введите описание";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!validate()) return;
        onSave(formData);
    };

    if (!isOpen) return null;

    return (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{hotel?.id ? "Редактировать отель" : "Добавить отель"}</h5>
                        <button type="button" className="btn-close" onClick={onCancel}></button>
                    </div>
                    <div className="modal-body">
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Название отеля *</label>
                                <input
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                                />
                                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Город *</label>
                                    <select
                                        name="cityId"
                                        value={formData.cityId}
                                        onChange={handleChange}
                                        className={`form-select ${errors.cityId ? "is-invalid" : ""}`}
                                    >
                                        <option value="">Выберите город</option>
                                        {cities.map((city) => (
                                            <option key={city.id} value={city.id}>
                                                {city.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.cityId && <div className="invalid-feedback">{errors.cityId}</div>}
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Категория *</label>
                                    <select
                                        name="categoryId"
                                        value={formData.categoryId}
                                        onChange={handleChange}
                                        className={`form-select ${errors.categoryId ? "is-invalid" : ""}`}
                                    >
                                        <option value="">Выберите категорию</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.categoryId && <div className="invalid-feedback">{errors.categoryId}</div>}
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Цена (руб/сутки) *</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        className={`form-control ${errors.price ? "is-invalid" : ""}`}
                                    />
                                    {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Рейтинг</label>
                                    <select name="rating" value={formData.rating} onChange={handleChange} className="form-select">
                                        <option value={1}>1 звезда</option>
                                        <option value={2}>2 звезды</option>
                                        <option value={3}>3 звезды</option>
                                        <option value={4}>4 звезды</option>
                                        <option value={5}>5 звезд</option>
                                    </select>
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Описание *</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className={`form-control ${errors.description ? "is-invalid" : ""}`}
                                    rows={3}
                                />
                                {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                            </div>

                            <div className="mb-3">
                                <label className="form-label">URL изображения</label>
                                <input name="image" value={formData.image} onChange={handleChange} className="form-control" />
                            </div>

                            <div className="mt-3">
                                <button type="submit" className="btn btn-primary me-2">Сохранить</button>
                                <button type="button" onClick={onCancel} className="btn btn-secondary">Отмена</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};