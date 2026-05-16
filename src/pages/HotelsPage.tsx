import { useNavigate } from "react-router-dom";
import { useHotels } from "../hooks/useHotels";
import { HotelList } from "../components/HotelList";
import type { Hotel } from "../app/types";

export const HotelsPage = () => {
  const navigate = useNavigate();
  const { hotels, isLoading, error, removeHotel } = useHotels();

  const handleEdit = (hotel: Hotel) => {
    navigate(`/hotels/edit/${hotel.id}`);
  };

  const handleDelete = async (hotel: Hotel) => {
    if (confirm(`Вы уверены, что хотите удалить отель "${hotel.name}"?`)) {
      try {
        await removeHotel(hotel);
      } catch (err) {
        console.error("Ошибка при удалении:", err);
      }
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 style={{ color: "#5d3a3a" }}>Наши отели</h1>
        <button
          onClick={() => navigate("/hotels/edit/new")}
          className="btn btn-success"
        >
          <i className="bi bi-plus-lg"></i> Добавить отель
        </button>
      </div>
      <HotelList
        hotels={hotels}
        isLoading={isLoading}
        error={error}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </>
  );
};