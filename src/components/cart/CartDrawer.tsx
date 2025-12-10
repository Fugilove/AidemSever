"use client";

import { useCartStore } from "@/lib/cart-store";
import styles from "./CartDrawer.module.css";
import CartRow from "./CartRow";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CartDrawer({ open, onClose }: Props) {
  const items = useCartStore((s) => s.items);
  const total = useCartStore((s) => s.totalPrice());
  const clear = useCartStore((s) => s.clear);

  return (
    <div className={`${styles.backdrop} ${open ? styles.show : ""}`}>
      <div className={`${styles.drawer} card`}>
        <div className={styles.header}>
          <h3>Корзина</h3>
          <button onClick={onClose} aria-label="Закрыть">
            <span className="material-icons">close</span>
          </button>
        </div>
        <div className={styles.content}>
          {items.length === 0 ? (
            <p className={styles.empty}>Корзина пуста</p>
          ) : (
            items.map((item) => <CartRow key={item.product.id} item={item} />)
          )}
        </div>
        <div className={styles.footer}>
          <div>
            <p className={styles.label}>Итого</p>
            <p className={styles.total}>{total.toFixed(2)} ₽</p>
          </div>
          <div className={styles.buttons}>
            <button onClick={clear} className={styles.textBtn}>
              Очистить
            </button>
            <button className={styles.primary}>Оформить</button>
          </div>
        </div>
      </div>
    </div>
  );
}

