import { ProductsResponse } from "@/types/product";

const BASE = "https://dummyjson.com";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    if (!q) {
      return Response.json(
        { products: [], total: 0 } as ProductsResponse,
        { status: 400 }
      );
    }

    const res = await fetch(`${BASE}/products/search?q=${encodeURIComponent(q)}&limit=100`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to search products");
    }

    const data: ProductsResponse = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error("API error - searchProducts:", error);
    return Response.json(
      { products: [], total: 0 } as ProductsResponse,
      { status: 500 }
    );
  }
}
