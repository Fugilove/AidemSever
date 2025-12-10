"use client";

import Image from "next/image";
import styles from "./CartRow.module.css";
import { useCartStore } from "@/lib/cart-store";
import { Product } from "@/types/product";

type CartItem = {
  product: Product;
  quantity: number;
};

type Props = {
  item: CartItem;
};

export default function CartRow({ item }: Props) {
  const update = useCartStore((s) => s.update);
  const remove = useCartStore((s) => s.remove);

  return (
    <div className={styles.row}>
      <div className={styles.thumb}>
        <Image src={item.product.thumbnail} alt={item.product.title} fill sizes="64px" />
      </div>
      <div className={styles.info}>
        <p className={styles.title}>{item.product.title}</p>
        <p className={styles.meta}>{item.product.brand || "Без бренда"}</p>
      </div>
      <div className={styles.qty}>
        <button onClick={() => update(item.product.id, item.quantity - 1)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => update(item.product.id, item.quantity + 1)}>+</button>
      </div>
      <div className={styles.price}>
        {(item.product.price * item.quantity).toFixed(2)} ₽
      </div>
      <button className={styles.remove} onClick={() => remove(item.product.id)}>
        <span className="material-icons">delete</span>
      </button>
    </div>
  );
}

