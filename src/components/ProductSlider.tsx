"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import styles from "./ProductSlider.module.css";
import { Product } from "@/types/product";
import Link from "next/link";

type Props = {
  items: Product[];
  intervalMs?: number;
};

export default function ProductSlider({ items, intervalMs = 3800 }: Props) {
  const slides = useMemo(() => items.slice(0, 6), [items]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!slides.length) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [slides, intervalMs]);

  if (!slides.length) return null;

  return (
    <div className={styles.slider}>
      {slides.map((item, idx) => (
        <Link
          key={item.id}
          className={`${styles.slide} ${idx === active ? styles.active : ""}`}
          href={`/products/${item.id}`}
        >
          <Image
            src={item.thumbnail}
            alt={item.title}
            fill
            sizes="(max-width: 900px) 100vw, 560px"
            priority={idx === 0}
          />
          <div className={styles.overlay}>
            <p className={styles.pill}>Новинка</p>
            <h3>{item.title}</h3>
            <div className={styles.price}>{item.price} ₽</div>
          </div>
        </Link>
      ))}
      <div className={styles.dots}>
        {slides.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Слайд ${idx + 1}`}
            className={idx === active ? styles.dotActive : styles.dot}
            onClick={() => setActive(idx)}
          />
        ))}
      </div>
    </div>
  );
}

