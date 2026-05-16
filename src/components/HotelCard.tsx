import type { Hotel } from "../app/types";

interface HotelCardProps {
    hotel: Hotel;
    onEdit: (hotel: Hotel) => void;
    onDelete: (hotel: Hotel) => void;
}

const renderStars = (rating: number): string => {
    return "★".repeat(rating) + "☆".repeat(5 - rating);
};

export const HotelCard = ({ hotel, onEdit, onDelete }: HotelCardProps) => {

    
    const cityName = hotel.city?.name || "Город не указан";
    const categoryName = hotel.category?.name || "Категория не указана";
    
    return (
        <div className="card h-100 shadow-sm">
            <img
                src={hotel.image || "https://via.placeholder.com/300x200"}
                className="card-img-top"
                alt={hotel.name}
                style={{ height: "200px", objectFit: "cover" }}
                onError={(e) => {
                    console.error("Ошибка загрузки изображения:", hotel.image);
                    e.currentTarget.src = "https://via.placeholder.com/300x200";
                }}
            />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{hotel.name}</h5>
                <p className="card-text text-danger fw-bold fs-4">{hotel.price} руб/сутки</p>
                <p className="card-text">{renderStars(hotel.rating)}</p>
                <p className="card-text">📍 {cityName}</p>
                <p className="card-text">🏷️ {categoryName}</p>
                <p className="card-text small flex-grow-1">{hotel.description}</p>
                <div className="mt-3">
                    <button onClick={() => onEdit(hotel)} className="btn btn-outline-warning me-2">
                        Редактировать
                    </button>
                    <button onClick={() => onDelete(hotel)} className="btn btn-outline-danger">
                        Удалить
                    </button>
                </div>
            </div>
        </div>
    );
};