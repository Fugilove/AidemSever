"use client";

import { ReactNode, useRef } from "react";
import styles from "./HorizontalScroller.module.css";

type Props = {
  title: string;
  children: ReactNode;
};

export default function HorizontalScroller({ title, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: number) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className={`${styles.wrap} card`}>
      <div className={styles.head}>
        <h3>{title}</h3>
        <div className={styles.controls}>
          <button onClick={() => scroll(-1)} aria-label="Назад">
            <span className="material-icons">chevron_left</span>
          </button>
          <button onClick={() => scroll(1)} aria-label="Вперёд">
            <span className="material-icons">chevron_right</span>
          </button>
        </div>
      </div>
      <div className={styles.track} ref={ref}>
        {children}
      </div>
    </section>
  );
}

