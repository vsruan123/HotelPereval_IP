import { html, render } from "lit-html";

import type { Hotel } from "../types/hotel";

interface HotelTableProperties {
    hotels: Hotel[];
    onEdit: (hotel: Hotel) => void;
    onDelete: (id: string) => void;
}

const renderStars = (rating: number): string => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
};

export const HotelTable = (properties: HotelTableProperties, container: HTMLElement) => {
    const template = html`
        <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            ${properties.hotels.length > 0
                ? properties.hotels.map(
                      (hotel) => html`
                          <div class="col">
                              <div class="card h-100 shadow-sm" style="background-color: #d4aaaa;">
                                  <img
                                      src="${hotel.image || "https://via.placeholder.com/300x200"}"
                                      class="card-img-top"
                                      alt="${hotel.name}"
                                      style="height: 200px; object-fit: cover"
                                  />
                                  <div class="card-body d-flex flex-column">
                                      <h5 class="card-title fw-bold">${hotel.name}</h5>
                                      <p class="card-text text-danger fw-bold fs-4">${hotel.price} руб/сутки</p>
                                      <p class="card-text">${renderStars(hotel.rating)}</p>
                                      <p class="card-text">
                                          <i class="bi bi-geo-alt-fill"></i>
                                          ${hotel.city?.name || "Город не указан"}
                                      </p>
                                      <p class="card-text">
                                          <i class="bi bi-tag-fill"></i>
                                          ${hotel.category?.name || "Категория не указана"}
                                      </p>
                                      <p class="card-text small flex-grow-1">${hotel.description}</p>
                                      <div class="d-flex flex-column gap-2 mt-3">
                                          <div class="btn-group w-100">
                                              <button
                                                  @click=${() => properties.onEdit(hotel)}
                                                  class="btn btn-outline-success"
                                              >
                                                  <i class="bi bi-pencil-fill"></i> Редактировать
                                              </button>
                                              <button
                                                  @click=${() => properties.onDelete(hotel.id!)}
                                                  class="btn btn-outline-danger"
                                              >
                                                  <i class="bi bi-trash-fill"></i> Удалить
                                              </button>
                                          </div>
                                          ${hotel.id === "1"
                                              ? html`
                                                    <a href="hotel.html" class="btn btn-primary w-100">
                                                        <i class="bi bi-info-circle"></i> Подробнее
                                                    </a>
                                                `
                                              : ""}
                                      </div>
                                  </div>
                              </div>
                          </div>
                      `
                  )
                : html`<div class="col-12 text-center p-5">Нет отелей</div>`}
        </div>
    `;

    render(template, container);
};
