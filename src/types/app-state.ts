import type { Category } from "./category";
import type { City } from "./city";
import type { Hotel } from "./hotel";

export interface AppState {
    hotels: Hotel[];
    hotelQuery: string | undefined;
    cities: City[];
    categories: Category[];
    editingHotel: Hotel | undefined;
    isFormOpen: boolean;
    idToDelete: string | undefined;
    isConfirmOpen: boolean;
}
