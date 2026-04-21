import type { Hotel } from "../app/types";

interface HotelCardProps {
    hotel: Hotel;
    onEdit: (hotel: Hotel) => void;
    onDelete: (id: string) => void;
}

const renderStars = (rating: number): string => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
};

export const HotelCard = ({ hotel, onEdit, onDelete }: HotelCardProps) => {
    return (
        <div className="card h-100 shadow-sm" style={{ backgroundColor: "#d4aaaa" }}>
            <img
                src={hotel.image || "https://via.placeholder.com/300x200"}
                className="card-img-top"
                alt={hotel.name}
                style={{ height: "200px", objectFit: "cover" }}
            />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{hotel.name}</h5>
                <p className="card-text text-danger fw-bold fs-4">{hotel.price} руб/сутки</p>
                <p className="card-text">{renderStars(hotel.rating)}</p>
                <p className="card-text">
                    <i className="bi bi-geo-alt-fill"></i> {hotel.city?.name || "Город не указан"}
                </p>
                <p className="card-text">
                    <i className="bi bi-tag-fill"></i> {hotel.category?.name || "Категория не указана"}
                </p>
                <p className="card-text small flex-grow-1">{hotel.description}</p>
                <div className="mt-3">
                    <button onClick={() => onEdit(hotel)} className="btn btn-outline-warning me-2">
                        <i className="bi bi-pencil-fill"></i> Редактировать
                    </button>
                    <button onClick={() => onDelete(hotel.id!)} className="btn btn-outline-danger">
                        <i className="bi bi-trash-fill"></i> Удалить
                    </button>
                </div>
            </div>
        </div>
    );
};