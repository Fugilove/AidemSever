"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./ProductCard.module.css";
import { Product } from "@/types/product";
import { useCartStore } from "@/lib/cart-store";
import ShareButton from "./ShareButton";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const add = useCartStore((s) => s.add);

  return (
    <article className={`${styles.card} card fade-in`}>
      <Link href={`/products/${product.id}`} className={styles.thumb}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(max-width: 600px) 100vw, 280px"
        />
        <span className={styles.price}>{product.price} ₽</span>
        {product.discountPercentage ? (
          <span className={styles.discount}>-{Math.round(product.discountPercentage)}%</span>
        ) : null}
      </Link>
      <div className={styles.body}>
        <div>
          <p className={styles.title}>{product.title}</p>
          <p className={styles.meta}>
            {product.brand || "Без бренда"} • {product.category}
          </p>
        </div>
        <div className={styles.footer}>
          <div className={styles.rating}>
            <span className="material-icons">star</span>
            {product.rating}
          </div>
          <div className={styles.actions}>
            <ShareButton product={product} />
            <button onClick={() => add(product, 1)}>В корзину</button>
          </div>
        </div>
      </div>
    </article>
  );
}

