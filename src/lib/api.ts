"use client";

import { Product, ProductsResponse } from "@/types/product";

const API_BASE = "/api";

async function safeFetch<T>(url: string): Promise<T> {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("Ошибка загрузки данных");
    }
    return res.json();
  } catch (e) {
    console.error("fetch failed", url, e);
    throw e;
  }
}

export async function getProducts(limit = 100): Promise<ProductsResponse> {
  try {
    return await safeFetch<ProductsResponse>(`${API_BASE}/products?limit=${limit}`);
  } catch (e) {
    console.error("getProducts error", e);
    return { products: [], total: 0 };
  }
}

export async function searchProducts(query: string): Promise<ProductsResponse> {
  try {
    return await safeFetch<ProductsResponse>(`${API_BASE}/products/search?q=${encodeURIComponent(query)}`);
  } catch (e) {
    console.error("searchProducts error", e);
    return { products: [], total: 0 };
  }
}

export async function getCategories(): Promise<string[]> {
  try {
    return await safeFetch<string[]>(`${API_BASE}/products/categories`);
  } catch (e) {
    console.error("getCategories error", e);
    return [];
  }
}

export async function getProductsByCategory(
  category: string
): Promise<ProductsResponse> {
  try {
    return await safeFetch<ProductsResponse>(`${API_BASE}/products/category?category=${encodeURIComponent(category)}`);
  } catch (e) {
    console.error("getProductsByCategory error", e);
    return { products: [], total: 0 };
  }
}

export async function getProduct(id: string | number): Promise<Product> {
  return safeFetch<Product>(`${API_BASE}/products/${id}`);
}

