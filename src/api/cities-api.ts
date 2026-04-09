import type { City } from "../types/city";
import { BaseApi } from "./base-api.ts";

export const citiesApi = new BaseApi<City>("cities");
