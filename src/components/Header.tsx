"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCartStore } from "@/lib/cart-store";
import CartDrawer from "./cart/CartDrawer";
import styles from "./Header.module.css";
import { useEffect, useState } from "react";

export default function Header() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const q = searchParams.get("q") || "";
  const [value, setValue] = useState(q);
  const totalCount = useCartStore((s) => s.totalCount());

  useEffect(() => {
    setValue(q);
  }, [q]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set("q", value);
    else params.delete("q");
    router.push(`${pathname}?${params.toString()}`);
    setOpen(false);
  };

  return (
    <>
      <header className={`${styles.bar} glass`}>
        <div className="container">
          <div className={styles.inner}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoDot} />
              Северяночка
            </Link>
            <p className={styles.subtitle}>Онлайн каталог</p>

            <form className={styles.search} onSubmit={handleSubmit}>
              <input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Поиск по товарам"
                aria-label="Поиск"
              />
              <button type="submit">Найти</button>
            </form>

            <div className={styles.actions}>
              <button className={styles.iconButton} type="button" aria-label="Избранное">
                <span className="material-icons">favorite_border</span>
                <span className={styles.caption}>Избранное</span>
              </button>
              <button
                className={styles.iconButton}
                type="button"
                onClick={() => setOpenCart(true)}
                aria-label="Корзина"
              >
                <span className="material-icons">shopping_bag</span>
                <span className={styles.caption}>Корзина</span>
                {totalCount > 0 && <span className={styles.badge}>{totalCount}</span>}
              </button>
              <button className={styles.iconButton} type="button" aria-label="Профиль">
                <span className="material-icons">person_outline</span>
                <span className={styles.caption}>Профиль</span>
              </button>
              <button
                className={`${styles.iconButton} ${styles.burger}`}
                onClick={() => setOpen((p) => !p)}
                aria-label="Меню"
              >
                <span className="material-icons">menu</span>
              </button>
            </div>
          </div>

          {open && (
            <div className={styles.mobileSearch}>
              <form onSubmit={handleSubmit}>
                <input
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Поиск по товарам"
                />
                <button type="submit">Найти</button>
              </form>
            </div>
          )}
        </div>
      </header>

      <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
    </>
  );
}

