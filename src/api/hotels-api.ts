import { BaseApi } from "./base-api";
import type { Hotel, HotelEntry } from "../app/types";

const EMBED_PARAMS = "?_embed=city&_embed=category";

class HotelsApi extends BaseApi<Hotel, HotelEntry> {
  async getAll(signal?: AbortSignal): Promise<Hotel[]> {
    return super.getAllWithParams(EMBED_PARAMS, signal);
  }

  async get(id: string | number, signal?: AbortSignal): Promise<Hotel> {
    return super.getWithParams(id, EMBED_PARAMS, signal);
  }
}

export const hotelsApi = new HotelsApi("hotels");