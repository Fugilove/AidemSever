const BASE = "https://dummyjson.com";

export async function GET() {
  try {
    const res = await fetch(`${BASE}/products/categories`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch categories");
    }

    const data: Array<string | { slug?: string; name?: string; url?: string }> =
      await res.json();

    const labels = data
      .map((c) => (typeof c === "string" ? c : c.slug || c.name || c.url || ""))
      .filter(Boolean);

    const categories = Array.from(new Set(labels));
    return Response.json(categories);
  } catch (error) {
    console.error("API error - getCategories:", error);
    return Response.json([], { status: 500 });
  }
}
