interface BaseEntity {
    id?: string | number;
}

const URL = "http://localhost:5174";

export class BaseApi<T extends BaseEntity> {
    protected baseUrl: string;

    constructor(resourcePath: string) {
        this.baseUrl = `${URL}/${resourcePath}`;
    }

    async getAll(): Promise<T[]> {
        const result = await fetch(this.baseUrl);
        if (!result.ok) {
            throw new Error(`Response status: ${result?.status}`);
        }
        return await result.json();
    }

    async delete(id: string | number): Promise<void> {
        const result = await fetch(`${this.baseUrl}/${id}`, { method: "DELETE" });
        if (!result.ok) {
            throw new Error(`Response status: ${result?.status}`);
        }
    }

    async save(item: T): Promise<T> {
        const isEdit = !!item.id;
        const method = isEdit ? "PUT" : "POST";
        const url = isEdit ? `${this.baseUrl}/${item.id}` : this.baseUrl;

        const result = await fetch(url, {
            method,
            body: JSON.stringify(item),
            headers: { "Content-type": "application/json" },
        });
        if (!result.ok) {
            throw new Error(`Response status: ${result?.status}`);
        }
        return await result.json();
    }
}
