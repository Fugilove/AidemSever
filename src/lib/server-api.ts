import { Product, ProductsResponse } from "@/types/product";

const BASE = "https://dummyjson.com";

async function serverFetch<T>(url: string): Promise<T> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      throw new Error("Ошибка загрузки данных");
    }
    return res.json();
  } catch (e) {
    console.error("server fetch failed", url, e);
    throw e;
  }
}

export async function getProductsServer(limit = 100): Promise<ProductsResponse> {
  try {
    return await serverFetch<ProductsResponse>(`${BASE}/products?limit=${limit}`);
  } catch (e) {
    console.error("getProductsServer error", e);
    return { products: [], total: 0 };
  }
}

export async function searchProductsServer(query: string): Promise<ProductsResponse> {
  try {
    return await serverFetch<ProductsResponse>(`${BASE}/products/search?q=${encodeURIComponent(query)}&limit=100`);
  } catch (e) {
    console.error("searchProductsServer error", e);
    return { products: [], total: 0 };
  }
}

export async function getCategoriesServer(): Promise<string[]> {
  try {
    const data = await serverFetch<Array<string | { slug?: string; name?: string; url?: string }>>(
      `${BASE}/products/categories`
    );
    const labels = data
      .map((c) => (typeof c === "string" ? c : c.slug || c.name || c.url || ""))
      .filter(Boolean);
    return Array.from(new Set(labels));
  } catch (e) {
    console.error("getCategoriesServer error", e);
    return [];
  }
}

export async function getProductsByCategoryServer(
  category: string
): Promise<ProductsResponse> {
  try {
    return await serverFetch<ProductsResponse>(`${BASE}/products/category/${encodeURIComponent(category)}?limit=100`);
  } catch (e) {
    console.error("getProductsByCategoryServer error", e);
    return { products: [], total: 0 };
  }
}

export async function getProductServer(id: string | number): Promise<Product> {
  return serverFetch<Product>(`${BASE}/products/${id}`);
}
