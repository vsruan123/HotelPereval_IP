import { Link, useNavigate } from "react-router-dom";

import { HotelsTable } from "../components/HotelsTable";
import { useHotels } from "../hooks/useHotels";
import type { Hotel } from "../app/types";

export const CatalogPage = () => {
    const navigate = useNavigate();
    const { hotels, isLoading, error, removeHotel } = useHotels();

    const handleEdit = (hotel: Hotel) => {
        navigate(`/catalog/edit/${hotel.id}`);
    };

    const handleDelete = async (hotel: Hotel) => {
        if (confirm(`Вы уверены, что хотите удалить отель "${hotel.name}"?`)) {
            try {
                await removeHotel(hotel);
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div className="container py-4">
            <div className="row mb-4">
                <div className="col-12 text-center">
                    <h1 className="display-4 fw-bold">Каталог отелей</h1>
                    <p className="lead">Выберите идеальное место для вашего отдыха</p>
                </div>
            </div>

            <div className="row mb-4">
                <div className="col-12">
                    <Link to="/catalog/edit" className="btn btn-success">
                        + Добавить отель
                    </Link>
                </div>
            </div>

            <HotelsTable
                data={hotels}
                isLoading={isLoading}
                error={error}
                onEdit={handleEdit}
                onRemove={handleDelete}
            />
        </div>
    );
};