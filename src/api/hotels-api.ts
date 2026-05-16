import { BaseCrudApi } from "./base-crud-api";
import type { Hotel, HotelEntry } from "../app/types";

const EMBED_PARAMS = "?_expand=city&_expand=category";

class HotelsApi extends BaseCrudApi<Hotel, HotelEntry> {
    async getAll(signal?: AbortSignal): Promise<Hotel[]> {
        console.log("Запрос к:", `${this.baseUrl}${EMBED_PARAMS}`);
        return super.getAllWithParams(EMBED_PARAMS, signal);
    }

    async get(id: string | number, signal?: AbortSignal): Promise<Hotel> {
        return super.getWithParams(id, EMBED_PARAMS, signal);
    }
}

export const hotelsApi = new HotelsApi("hotels");