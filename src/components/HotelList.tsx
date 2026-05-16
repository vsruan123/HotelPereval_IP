import type { Hotel } from "../app/types";
import { HotelCard } from "./HotelCard";
interface HotelListProps {
  hotels: Hotel[];
  isLoading: boolean;
  error: string | null;
  onEdit: (hotel: Hotel) => void;
  onDelete: (hotel: Hotel) => void;
}

export const HotelList = ({
  hotels,
  isLoading,
  error,
  onEdit,
  onDelete,
}: HotelListProps) => {
  if (error && !isLoading) {
    return (
      <div className="alert alert-danger text-center" role="alert">
        <i className="bi bi-exclamation-triangle-fill fs-1"></i>
        <p className="mt-2">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center py-5">
        <div
          className="spinner-border"
          style={{ color: "#5d3a3a", width: "3rem", height: "3rem" }}
          role="status"
        >
          <span className="visually-hidden">Загрузка...</span>
        </div>
        <p className="mt-2">Загрузка данных...</p>
      </div>
    );
  }

  if (hotels.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-building fs-1 text-muted"></i>
        <p className="text-muted mt-2">Нет отелей.</p>
        <p className="text-muted">Нажмите "Добавить отель", чтобы создать первый.</p>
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