const URL = "http://localhost:5174";

export class BaseReadApi<R extends BaseEntity> {
  protected baseUrl: string;

  constructor(resourcePath: string) {
    this.baseUrl = `${URL}/${resourcePath}`;
  }

  protected async getAllWithParams(
    params: string = "",
    signal?: AbortSignal
  ): Promise<R[]> {
    const response = await fetch(`${this.baseUrl}${params}`, { signal });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  async getAll(signal?: AbortSignal): Promise<R[]> {
    return this.getAllWithParams("", signal);
  }

  protected async getWithParams(
    id: string | number,
    params: string = "",
    signal?: AbortSignal
  ): Promise<R> {
    const response = await fetch(`${this.baseUrl}/${id}${params}`, { signal });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  async get(id: string | number, signal?: AbortSignal): Promise<R> {
    return this.getWithParams(id, "", signal);
  }
}

export class BaseApi<
  R extends BaseEntity,
  W extends { id?: string }
> extends BaseReadApi<R> {
  async delete(id: string | number): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  }

  async save(item: W): Promise<R> {
    const isNew = !item.id;
    const url = isNew ? this.baseUrl : `${this.baseUrl}/${item.id}`;
    const method = isNew ? "POST" : "PUT";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(item),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  }
}

import type { BaseEntity } from "../app/types";