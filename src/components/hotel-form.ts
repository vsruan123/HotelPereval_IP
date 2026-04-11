import { html, render } from "lit-html";

import type { Category } from "../types/category";
import type { City } from "../types/city";
import type { Hotel } from "../types/hotel";

interface HotelFormProperties {
    isOpen: boolean;
    hotel: Hotel | undefined;
    cities: City[] | undefined;
    categories: Category[] | undefined;
    onSave: (hotel: Hotel) => void;
    onClose: () => void;
}

export const HotelForm = (properties: HotelFormProperties, container: HTMLElement) => {
    if (!properties.isOpen) {
        render(html``, container);
        return;
    }

    const isEdit = !!properties.hotel?.id;

    const handleSubmit = (event: Event) => {
        event.preventDefault();
        event.stopPropagation();
        const form = event.target as HTMLFormElement;

        if (!form.checkValidity()) {
            form.classList.add("was-validated");
            return;
        }

        form.classList.remove("was-validated");
        const formData = new FormData(form);

        const data: Hotel = {
            id: properties.hotel?.id,
            name: formData.get("name") as string,
            cityId: formData.get("cityId") as string,
            categoryId: formData.get("categoryId") as string,
            price: Number(formData.get("price")),
            rating: Number(formData.get("rating")),
            description: formData.get("description") as string,
            image: (formData.get("image") as string) || undefined,
        };
        properties.onSave(data);
    };

    const template = html`
        <div class="modal d-block" style="background: rgba(0,0,0,0.6)" tabindex="-1">
            <div class="modal-dialog modal-lg">
                <form class="modal-content needs-validation" @submit=${handleSubmit} novalidate>
                    <div class="modal-header">
                        <h5 class="modal-title">${isEdit ? "Редактировать" : "Добавить"} отель</h5>
                        <button type="button" class="btn-close" @click=${properties.onClose}></button>
                    </div>
                    <div class="modal-body">
                        <div class="row g-3">
                            <div class="col-12 col-md-8">
                                <label class="form-label">Название отеля *</label>
                                <input
                                    name="name"
                                    .value=${properties.hotel?.name || ""}
                                    class="form-control"
                                    required
                                />
                            </div>
                            <div class="col-12 col-md-4">
                                <label class="form-label">Цена (руб/сутки) *</label>
                                <input
                                    type="number"
                                    name="price"
                                    .value=${properties.hotel?.price || ""}
                                    class="form-control"
                                    required
                                    min="0"
                                />
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label">Город *</label>
                                <select name="cityId" class="form-select" required>
                                    <option value="" disabled ?selected=${properties.hotel?.cityId == undefined}>
                                        Выберите город...
                                    </option>
                                    ${properties.cities?.map(
                                        (city) => html`
                                            <option
                                                value="${city.id}"
                                                ?selected=${properties.hotel?.cityId === city.id}
                                            >
                                                ${city.name}
                                            </option>
                                        `
                                    )}
                                </select>
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label">Категория *</label>
                                <select name="categoryId" class="form-select" required>
                                    <option value="" disabled ?selected=${properties.hotel?.categoryId == undefined}>
                                        Выберите категорию...
                                    </option>
                                    ${properties.categories?.map(
                                        (category) => html`
                                            <option
                                                value="${category.id}"
                                                ?selected=${properties.hotel?.categoryId === category.id}
                                            >
                                                ${category.name}
                                            </option>
                                        `
                                    )}
                                </select>
                            </div>
                            <div class="col-12 col-md-6">
                                <label class="form-label">Рейтинг *</label>
                                <select name="rating" class="form-select" required>
                                    <option value="" disabled ?selected=${properties.hotel?.rating == undefined}>
                                        Выберите рейтинг
                                    </option>
                                    ${[1, 2, 3, 4, 5].map(
                                        (r) => html`
                                            <option value="${r}" ?selected=${properties.hotel?.rating === r}>
                                                ${r} звезд${r === 1 ? "а" : "ы"}
                                            </option>
                                        `
                                    )}
                                </select>
                            </div>
                            <div class="col-12">
                                <label class="form-label">Описание *</label>
                                <textarea name="description" class="form-control" rows="2" required>
                                    ${properties.hotel?.description || ""}
                        </textarea>
                            </div>
                            <div class="col-12">
                                <label class="form-label">URL изображения</label>
                                <input
                                    name="image"
                                    .value=${properties.hotel?.image || ""}
                                    class="form-control"
                                    placeholder="https://example.com/hotel.jpg"
                                />
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="submit" class="btn btn-primary px-4">Сохранить</button>
                        <button type="button" class="btn btn-secondary" @click=${properties.onClose}>Отмена</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    render(template, container);
};
