import { getCategoriesServer, getProductsServer } from "@/lib/server-api";
import type { ProductsResponse } from "@/types/product";
import SearchSection from "@/components/SearchSection";

export const dynamic = "force-dynamic";

export default async function Home() {
  let productsRes: ProductsResponse = { products: [], total: 0 };
  let categories: string[] = [];
  try {
    [productsRes, categories] = await Promise.all([getProductsServer(), getCategoriesServer()]);
  } catch (e) {
    console.error("Home data load error", e);
  }

  return (
    <main style={{ padding: "16px 0 40px" }}>
      <SearchSection initialProducts={productsRes.products} categories={categories} />
    </main>
  );
}
