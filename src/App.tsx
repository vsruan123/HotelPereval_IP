import { useHotels } from "./hooks/use-hotels";
import { HotelForm } from "./components/HotelForm";
import { HotelList } from "./components/HotelList";

export const App = () => {
    const {
        hotels,
        cities,
        categories,
        editingHotel,
        isFormOpen,
        saveHotel,
        deleteHotel,
        openCreateForm,
        openEditForm,
        closeForm,
    } = useHotels();

    return (
        <div className="container py-4">
            <div className="row mb-4">
                <div className="col-12 text-center">
                    <h1 className="display-4 fw-bold" style={{ color: "#5d3a3a" }}>
                        Каталог отелей
                    </h1>
                    <p className="lead">Выберите идеальное место для вашего отдыха</p>
                </div>
            </div>

            <div className="row mb-4">
                <div className="col-12">
                    <button onClick={openCreateForm} className="btn btn-success">
                        <i className="bi bi-plus-lg"></i> Добавить отель
                    </button>
                </div>
            </div>

            {isFormOpen && (
                <HotelForm
                    hotel={editingHotel}
                    cities={cities}
                    categories={categories}
                    onSave={saveHotel}
                    onCancel={closeForm}
                />
            )}

            <HotelList hotels={hotels} onEdit={openEditForm} onDelete={deleteHotel} />
        </div>
    );
};