import { BaseReadApi } from "./base-api";
import type { Category } from "../app/types";

export const categoriesApi = new BaseReadApi<Category>("categories");