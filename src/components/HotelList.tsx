import type { Hotel } from "../app/types";
import { HotelCard } from "./HotelCard";

interface HotelListProps {
    hotels: Hotel[];
    onEdit: (hotel: Hotel) => void;
    onDelete: (id: string) => void;
}

export const HotelList = ({ hotels, onEdit, onDelete }: HotelListProps) => {
    if (hotels.length === 0) {
        return (
            <div className="text-center p-5">
                <i className="bi bi-building fs-1 text-muted"></i>
                <p className="text-muted mt-2">Нет отелей. Добавьте первый отель!</p>
            </div>
        );
    }

    return (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
            {hotels.map((hotel) => (
                <div key={hotel.id} className="col">
                    <HotelCard hotel={hotel} onEdit={onEdit} onDelete={onDelete} />
                </div>
            ))}
        </div>
    );
};