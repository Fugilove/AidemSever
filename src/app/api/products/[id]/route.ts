import { Product } from "@/types/product";

const BASE = "https://dummyjson.com";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const res = await fetch(`${BASE}/products/${params.id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch product");
    }

    const data: Product = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error("API error - getProduct:", error);
    return Response.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}
