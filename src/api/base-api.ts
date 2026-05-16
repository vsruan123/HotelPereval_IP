import type { BaseEntity } from "../app/types";
import { URL } from "./constants";

export class BaseReadApi<R extends BaseEntity> {
    protected baseUrl: string;

    constructor(resourcePath: string) {
        this.baseUrl = `${URL}/${resourcePath}`;
        console.log("Base URL:", this.baseUrl);
    }

    protected async getAllWithParams(params: string = "", signal?: AbortSignal): Promise<R[]> {
        const url = `${this.baseUrl}${params}`;
        console.log("GET URL:", url);
        const result = await fetch(url, { signal });
        if (!result.ok) {
            throw new Error(`Response status: ${result?.status}`);
        }
        const data = await result.json();
        console.log("GET Response:", data);
        return data;
    }

    async getAll(signal?: AbortSignal): Promise<R[]> {
        return this.getAllWithParams("", signal);
    }

    protected async getWithParams(id: string | number, params: string = "", signal?: AbortSignal): Promise<R> {
        const url = `${this.baseUrl}/${id}${params}`;
        console.log("GET URL:", url);
        const result = await fetch(url, { signal });
        if (!result.ok) {
            throw new Error(`Response status: ${result?.status}`);
        }
        return await result.json();
    }

    async get(id: string | number, signal?: AbortSignal): Promise<R> {
        return this.getWithParams(id, "", signal);
    }
}