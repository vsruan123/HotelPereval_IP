import { type ChangeEvent, type FormEvent, useEffect, useState } from "react";
import type { Category, City, HotelEntry, StatusType } from "../app/types";
import { STATUS } from "../app/types";

interface HotelFormProps {
  hotel: HotelEntry;
  cities: City[];
  categories: Category[];
  isLoading: boolean;
  error: string | null;
  status: StatusType;
  isSuccess: boolean;
  setStatus: (status: StatusType) => void;
  onSave: (hotel: HotelEntry) => Promise<void>;
  onCancel: () => void;
}

const REQ_FIELDS = ["name", "cityId", "categoryId", "description"] as const;

export const HotelForm = ({
  hotel,
  cities,
  categories,
  isLoading,
  error,
  status,
  isSuccess,
  setStatus,
  onSave,
  onCancel,
}: HotelFormProps) => {
  const [formData, setFormData] = useState<HotelEntry>(hotel);

  useEffect(() => {
    setFormData(hotel);
  }, [hotel]);

  const isSubmitting = status === STATUS.submitting;
  const isEmpty = REQ_FIELDS.some((field) => !formData[field]?.toString().trim());
  const isSaveDisabled = isSubmitting || isEmpty || isLoading;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    if (status === STATUS.success) setStatus(STATUS.typing);
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSaveDisabled) return;
    setStatus(STATUS.submitting);
    try {
      await onSave(formData);
      setStatus(STATUS.success);
    } catch {
      setStatus(STATUS.error);
    }
  };

  if (isLoading && !isSubmitting) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" style={{ color: "#5d3a3a" }} role="status">
          <span className="visually-hidden">Загрузка...</span>
        </div>
        <p>Загрузка данных...</p>
      </div>
    );
  }

  return (
    <div className="card shadow-sm" style={{ backgroundColor: "#d4aaaa" }}>
      <div className="card-header" style={{ backgroundColor: "#c49a9a" }}>
        <h3 className="mb-0" style={{ color: "#5d3a3a" }}>
          {hotel.id ? "Редактировать отель" : "Добавить отель"}
        </h3>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            {error}
          </div>
        )}
        {isSuccess && !error && (
          <div className="alert alert-success" role="alert">
            <i className="bi bi-check-circle-fill me-2"></i>
            Форма успешно отправлена!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <fieldset disabled={isSubmitting} className="border-0 p-0">
            <div className="mb-3">
              <label className="form-label fw-bold">Название отеля *</label>
              <input
                type="text"
                name="name"
                value={formData.name || ""}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Город *</label>
                <select
                  name="cityId"
                  value={formData.cityId || ""}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Выберите город</option>
                  {cities.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Категория *</label>
                <select
                  name="categoryId"
                  value={formData.categoryId || ""}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Выберите категорию</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Цена (руб/сутки)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price || 0}
                  onChange={handleChange}
                  className="form-control"
                  min="0"
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Рейтинг</label>
                <select
                  name="rating"
                  value={formData.rating || 1}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="1">1 звезда</option>
                  <option value="2">2 звезды</option>
                  <option value="3">3 звезды</option>
                  <option value="4">4 звезды</option>
                  <option value="5">5 звезд</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Описание *</label>
              <textarea
                name="description"
                value={formData.description || ""}
                onChange={handleChange}
                className="form-control"
                rows={3}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">URL изображения</label>
              <input
                type="text"
                name="image"
                value={formData.image || ""}
                onChange={handleChange}
                className="form-control"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="mt-4 d-flex gap-2">
              <button type="submit" className="btn btn-primary" disabled={isSaveDisabled}>
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Сохранение...
                  </>
                ) : (
                  "Сохранить"
                )}
              </button>
              <button type="button" onClick={onCancel} className="btn btn-secondary">
                Отмена
              </button>
            </div>
          </fieldset>
        </form>
      </div>
    </div>
  );
};