import { ProductsResponse } from "@/types/product";

const BASE = "https://dummyjson.com";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    if (!category) {
      return Response.json(
        { products: [], total: 0 } as ProductsResponse,
        { status: 400 }
      );
    }

    const res = await fetch(
      `${BASE}/products/category/${encodeURIComponent(category)}?limit=100`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch products by category");
    }

    const data: ProductsResponse = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error("API error - getProductsByCategory:", error);
    return Response.json(
      { products: [], total: 0 } as ProductsResponse,
      { status: 500 }
    );
  }
}
