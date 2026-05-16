import type { BaseEntity } from "../app/types";
import { BaseReadApi } from "./base-api.ts";

export class BaseCrudApi<R extends BaseEntity, W extends BaseEntity> extends BaseReadApi<R> {
    async delete(id: string | number, signal?: AbortSignal): Promise<void> {
        const result = await fetch(`${this.baseUrl}/${id}`, { method: "DELETE", signal });
        if (!result.ok) {
            throw new Error(`Response status: ${result?.status}`);
        }
    }

    async save(item: W, signal?: AbortSignal): Promise<R> {
        const isEdit = !!item.id;
        const method = isEdit ? "PUT" : "POST";
        const url = isEdit ? `${this.baseUrl}/${item.id}` : this.baseUrl;

        const result = await fetch(url, {
            method,
            body: JSON.stringify(item),
            headers: { "Content-Type": "application/json" },
            signal,
        });
        if (!result.ok) {
            throw new Error(`Response status: ${result?.status}`);
        }
        return await result.json();
    }
}