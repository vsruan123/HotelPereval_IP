import { BaseReadApi } from "./base-api.ts";

import type { Category } from "../app/types";

export const categoriesApi = new BaseReadApi<Category>("categories");
