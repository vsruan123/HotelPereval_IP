import { ConfirmModal } from "./components/confirm-modal.ts";
import { HotelForm } from "./components/hotel-form.ts";
import { HotelTable } from "./components/hotel-table.ts";
import { createHotelActions } from "./logic/hotel-logic.ts";
import type { AppState } from "./types/app-state";

const tableRoot = document.querySelector("#hotels-container")! as HTMLElement;
const formRoot = document.querySelector("#hotel-form-root")! as HTMLElement;
const confirmRoot = document.querySelector("#hotel-confirm-root")! as HTMLElement;

const state: AppState = {
    hotels: [],
    hotelQuery: undefined,
    cities: [],
    categories: [],
    editingHotel: undefined,
    isFormOpen: false,
    idToDelete: undefined,
    isConfirmOpen: false,
};

const actions = createHotelActions(state, renderApp);

function renderApp() {
    HotelTable(
        {
            hotels: actions.getFilteredHotels(),
            onEdit: actions.handleEdit,
            onDelete: actions.handleDelete,
        },
        tableRoot
    );

    HotelForm(
        {
            isOpen: state.isFormOpen,
            hotel: state.editingHotel,
            cities: state.cities,
            categories: state.categories,
            onClose: actions.handleEditCancel,
            onSave: actions.handleSave,
        },
        formRoot
    );

    ConfirmModal(
        {
            isOpen: state.isConfirmOpen,
            title: "Удаление отеля",
            message: "Вы действительно хотите удалить этот отель?",
            onCancel: actions.handleDeleteCancel,
            onConfirm: actions.handleDeleteConfirm,
        },
        confirmRoot
    );
}

document.querySelector("#add-hotel-btn")?.addEventListener("click", () => {
    actions.handleCreate();
});

document.querySelector("#search-input")?.addEventListener("input", (event) => {
    state.hotelQuery = (event.target as HTMLInputElement).value;
    renderApp();
});

await actions.handleInit();
