import { ProductsResponse } from "@/types/product";

const BASE = "https://dummyjson.com";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit") || "100";

    const res = await fetch(`${BASE}/products?limit=${limit}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const data: ProductsResponse = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error("API error - getProducts:", error);
    return Response.json(
      { products: [], total: 0 } as ProductsResponse,
      { status: 500 }
    );
  }
}
