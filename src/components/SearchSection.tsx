"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Product } from "@/types/product";
import {
  getProducts,
  getProductsByCategory,
  searchProducts,
} from "@/lib/api";
import Hero from "./Hero";
import ProductSlider from "./ProductSlider";
import Filters from "./Filters";
import ProductCard from "./ProductCard";
import styles from "./SearchSection.module.css";

type Props = {
  initialProducts: Product[];
  categories: string[];
};

export default function SearchSection({ initialProducts, categories }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState("");
  const [sort, setSort] = useState<"popular" | "price-asc" | "price-desc" | "rating">(
    "popular"
  );
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const pageSize = view === "list" ? 8 : 12;

  const query = searchParams.get("q") || "";

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, selected]);

  const featured = useMemo(() => products.slice(0, 6), [products]);

  const sorted = useMemo(() => {
    const copy = [...products];
    switch (sort) {
      case "price-asc":
        copy.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        copy.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        copy.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return copy;
  }, [products, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, page, pageSize]);

  async function load() {
    setLoading(true);
    setError("");
    try {
      if (query) {
        const data = await searchProducts(query);
        setProducts(data.products);
        return;
      }
      if (selected) {
        const data = await getProductsByCategory(selected);
        setProducts(data.products);
        return;
      }
      const data = await getProducts();
      setProducts(data.products);
    } catch (e) {
      setError("Не удалось загрузить товары");
    } finally {
      setLoading(false);
    }
  }

  function handleCategory(cat: string) {
    setSelected(cat);
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    router.replace(`/?${params.toString()}`);
    setPage(1);
  }

  function handleReset() {
    setSelected("");
    const params = new URLSearchParams(searchParams.toString());
    params.delete("q");
    router.replace(`/?${params.toString()}`);
    load();
    setPage(1);
  }

  function changeSort(value: typeof sort) {
    setSort(value);
    setPage(1);
  }

  function changeView(next: "grid" | "list") {
    setView(next);
    setPage(1);
  }

  return (
    <div className="container">
      <Hero onCategory={handleCategory} />
      <div className={styles.sliderWrap}>
        <ProductSlider items={featured} />
      </div>

      <div className={styles.layout}>
        <Filters
          categories={categories}
          selected={selected}
          onSelect={handleCategory}
          onReset={handleReset}
        />

        <section className={styles.gridSection}>
          <div className={styles.toolbar}>
            <div className={styles.sort}>
              <span className={styles.muted}>Сортировка:</span>
              <select value={sort} onChange={(e) => changeSort(e.target.value as any)}>
                <option value="popular">По популярности</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
                <option value="rating">По рейтингу</option>
              </select>
            </div>
            <div className={styles.view}>
              <button
                className={view === "grid" ? styles.viewActive : ""}
                onClick={() => changeView("grid")}
                aria-label="Сетка"
              >
                <span className="material-icons">grid_view</span>
              </button>
              <button
                className={view === "list" ? styles.viewActive : ""}
                onClick={() => changeView("list")}
                aria-label="Список"
              >
                <span className="material-icons">view_list</span>
              </button>
            </div>
          </div>

          {loading ? (
            <div className={styles.skeletonGrid}>
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className={styles.skeleton} />
              ))}
            </div>
          ) : (
            <>
              <div className={view === "grid" ? styles.grid : styles.list}>
                {pageItems.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
              {pageItems.length === 0 && (
                <div className={styles.empty}>
                  <span className="material-icons">search</span>
                  <p className={styles.emptyTitle}>Ничего не найдено</p>
                  <p className={styles.emptySubtitle}>
                    Попробуйте изменить запрос или выбрать другую категорию
                  </p>
                </div>
              )}
            </>
          )}
          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <span className="material-icons">chevron_left</span>
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  className={page === idx + 1 ? styles.pageActive : ""}
                  onClick={() => setPage(idx + 1)}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                <span className="material-icons">chevron_right</span>
              </button>
            </div>
          )}
          {error && <div className={styles.error}>{error}</div>}
        </section>
      </div>
    </div>
  );
}

