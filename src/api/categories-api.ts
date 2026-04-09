import type { Category } from "../types/category";
import { BaseApi } from "./base-api.ts";

export const categoriesApi = new BaseApi<Category>("categories");
