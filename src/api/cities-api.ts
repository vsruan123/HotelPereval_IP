import { BaseReadApi } from "./base-api";
import type { City } from "../app/types";

export const citiesApi = new BaseReadApi<City>("cities");