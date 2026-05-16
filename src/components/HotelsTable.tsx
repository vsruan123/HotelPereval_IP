import type { Hotel } from "../app/types";
import { HotelCard } from "./HotelCard";

interface HotelsTableProps {
    data: Hotel[];
    isLoading: boolean;
    error: string | undefined;
    onEdit: (hotel: Hotel) => void;
    onRemove: (hotel: Hotel) => void;
}

export const HotelsTable = ({ data, isLoading, error, onEdit, onRemove }: HotelsTableProps) => {
    if (isLoading) {
        return <div className="text-center p-5">Загрузка отелей...</div>;
    }

    if (error) {
        return <div className="text-center p-5 text-danger">Ошибка: {error}</div>;
    }

    if (data.length === 0) {
        return <div className="text-center p-5">Нет отелей. Добавьте первый отель!</div>;
    }

    return (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {data.map((hotel) => (
                <div key={hotel.id} className="col">
                    <HotelCard hotel={hotel} onEdit={onEdit} onDelete={onRemove} />
                </div>
            ))}
        </div>
    );
};