import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useHotel } from "../hooks/useHotel";
import { useCities } from "../hooks/useCities";
import { useCategories } from "../hooks/useCategories";
import { HotelForm } from "../components/HotelForm";

export const HotelEditPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { hotelId } = useParams<{ hotelId: string }>();
  const id = hotelId === "new" ? undefined : hotelId;

  const {
    hotel,
    isLoading: isHotelLoading,
    error: hotelError,
    status,
    saveHotel,
    setStatus,
  } = useHotel(id);
  const { cities, isLoading: isCitiesLoading, error: citiesError } = useCities();
  const { categories, isLoading: isCategoriesLoading, error: categoriesError } =
    useCategories();

  const isLoading = isHotelLoading || isCitiesLoading || isCategoriesLoading;
  const error = hotelError || citiesError || categoriesError;

  const isSuccess = location.state?.success === true;

  const handleSave = async (hotelData: typeof hotel) => {
    const result = await saveHotel(hotelData);
    if (result?.id) {
      navigate(`/hotels/edit/${result.id}`, {
        replace: true,
        state: { success: true },
      });
    }
  };

  const handleCancel = () => {
    navigate("/hotels");
  };

  return (
    <HotelForm
      key={hotel.id || "new"}
      hotel={hotel}
      cities={cities}
      categories={categories}
      isLoading={isLoading}
      error={error}
      status={status}
      isSuccess={isSuccess}
      setStatus={setStatus}
      onSave={handleSave}
      onCancel={handleCancel}
    />
  );
};