import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductServer, getProductsByCategoryServer } from "@/lib/server-api";
import ProductCard from "@/components/ProductCard";
import styles from "./page.module.css";
import ProductGallery from "@/components/ProductGallery";
import ProductActions from "@/components/ProductActions";
import HorizontalScroller from "@/components/HorizontalScroller";
import Reviews from "@/components/Reviews";

export const dynamic = "force-dynamic";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let product;
  try {
    product = await getProductServer(id);
  } catch {
    return notFound();
  }

  const related =
    product?.category
      ? (await getProductsByCategoryServer(product.category)).products.filter(
          (p) => p.id !== product.id
        )
      : [];

  return (
    <main className="container" style={{ padding: "20px 0 40px" }}>
      <nav className={styles.breadcrumbs}>
        <Link href="/">Главная</Link>
        <span>/</span>
        <Link href={`/products/category/${product.category}`}>{product.category}</Link>
        <span>/</span>
        <span className={styles.muted}>{product.title}</span>
      </nav>

      <section className={`${styles.card} card`}>
        <ProductGallery images={product.images} title={product.title} />

        <div className={styles.info}>
          <p className={styles.eyebrow}>Товар</p>
          <h1>{product.title}</h1>
          <p className={styles.price}>{product.price} ₽</p>
          <p className={styles.desc}>{product.description}</p>

          <div className={styles.params}>
            <span>Бренд: {product.brand || "—"}</span>
            <span>Категория: {product.category}</span>
            <span>Рейтинг: {product.rating}</span>
            <span>Склад: {product.stock} шт.</span>
            {product.discountPercentage ? (
              <span>Скидка: -{Math.round(product.discountPercentage)}%</span>
            ) : null}
          </div>

          <div className={styles.availability}>
            <p className={styles.eyebrow}>Наличие</p>
            <div className={styles.badges}>
              <span className={styles.storeBadge}>Центральный склад • есть</span>
              <span className={styles.storeBadge}>
                Магазин у дома • {product.stock > 2 ? "есть" : "мало"}
              </span>
              <span className={styles.storeBadge}>
                Доставка завтра • {product.stock > 0 ? "доступна" : "нет"}
              </span>
            </div>
          </div>

          <ProductActions product={product} />
        </div>
      </section>

      {related.length > 0 && (
        <>
          <HorizontalScroller title="С этим товаром покупают">
            {related.slice(0, 6).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </HorizontalScroller>
          <HorizontalScroller title="Акции и предложения">
            {related.slice(2, 8).map((p) => (
              <ProductCard key={`promo-${p.id}`} product={p} />
            ))}
          </HorizontalScroller>
        </>
      )}

      <Reviews />
    </main>
  );
}

