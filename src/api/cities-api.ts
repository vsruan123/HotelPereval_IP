import { BaseReadApi } from "./base-api.ts";

import type { City } from "../app/types";

export const citiesApi = new BaseReadApi<City>("cities");
