import { useNavigate, useParams } from "react-router-dom";

import { HotelForm } from "../components/HotelForm";
import { useHotel } from "../hooks/useHotel";
import { useCities } from "../hooks/useCities";
import { useCategories } from "../hooks/useCategories";

export const HotelEditPage = () => {
    const navigate = useNavigate();
    const { hotelId } = useParams();
    const { hotel, isLoading: isHotelLoading, error: hotelError, saveHotel } = useHotel(hotelId);
    const { cities, isLoading: isCitiesLoading, error: citiesError } = useCities();
    const { categories, isLoading: isCategoriesLoading, error: categoriesError } = useCategories();

    const isLoading = isHotelLoading || isCitiesLoading || isCategoriesLoading;
    const error = hotelError || citiesError || categoriesError;

    const handleSave = async (hotelData: typeof hotel) => {
        await saveHotel(hotelData);
        navigate("/catalog", { state: { success: true } });
    };

    return (
        <div className="container py-4">
            <div className="row">
                <div className="col-lg-8 mx-auto">
                    <h2>{hotelId ? "Редактирование отеля" : "Добавление отеля"}</h2>
                    <HotelForm
                        key={hotel.id || "new"}
                        data={hotel}
                        cities={cities}
                        categories={categories}
                        isLoading={isLoading}
                        error={error}
                        onSave={handleSave}
                    />
                </div>
            </div>
        </div>
    );
};