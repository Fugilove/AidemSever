"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { useCartStore } from "@/lib/cart-store";
import styles from "./ProductActions.module.css";
import ShareButton from "./ShareButton";

type Props = {
  product: Product;
};

export default function ProductActions({ product }: Props) {
  const add = useCartStore((s) => s.add);
  const [qty, setQty] = useState(1);

  const onAdd = () => add(product, qty);

  return (
    <div className={styles.actions}>
      <div className={styles.qty}>
        <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
        <span>{qty}</span>
        <button onClick={() => setQty((q) => q + 1)}>+</button>
      </div>
      <button className="btn btn-primary" onClick={onAdd} style={{ flex: 1 }}>
        В корзину — {(product.price * qty).toFixed(2)} ₽
      </button>
      <button className="btn btn-outline">{product.stock > 0 ? "В наличии" : "Нет в наличии"}</button>
      <ShareButton product={product} />
    </div>
  );
}

