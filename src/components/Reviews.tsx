"use client";

import { useMemo, useState } from "react";
import styles from "./Reviews.module.css";

type Review = { id: string; name: string; rating: number; text: string };

const initial: Review[] = [
  { id: "r1", name: "Анна", rating: 5, text: "Свежий товар, быстрая доставка." },
  { id: "r2", name: "Иван", rating: 4, text: "Цена/качество отличные, упаковка целая." },
];

export default function Reviews() {
  const [items, setItems] = useState<Review[]>(initial);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  const avg = useMemo(
    () =>
      items.length ? (items.reduce((s, r) => s + r.rating, 0) / items.length).toFixed(1) : "0.0",
    [items]
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setItems((prev) => [
      { id: crypto.randomUUID(), name: "Гость", rating, text: text.trim() },
      ...prev,
    ]);
    setText("");
    setRating(5);
  };

  return (
    <section className={`${styles.wrap} card`}>
      <div className={styles.head}>
        <div>
          <p className={styles.eyebrow}>Отзывы</p>
          <h3>Средняя оценка {avg} / 5</h3>
          <div className={styles.stars}>
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className={`material-icons ${i < Math.round(Number(avg)) ? styles.starActive : styles.star}`}
              >
                star
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.list}>
        {items.map((r) => (
          <div key={r.id} className={styles.item}>
            <div className={styles.itemHead}>
              <strong>{r.name}</strong>
              <div className={styles.rating}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`material-icons ${i < r.rating ? styles.starActive : styles.star}`}
                  >
                    star
                  </span>
                ))}
              </div>
            </div>
            <p className={styles.text}>{r.text}</p>
          </div>
        ))}
      </div>

      <form className={styles.form} onSubmit={submit}>
        <textarea
          placeholder="Ваш отзыв"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className={styles.formRow}>
          <div className={styles.ratingPicker}>
            {Array.from({ length: 5 }).map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setRating(i + 1)}
                className={i < rating ? styles.starBtnActive : styles.starBtn}
                aria-label={`Оценка ${i + 1}`}
              >
                <span className="material-icons">star</span>
              </button>
            ))}
          </div>
          <button type="submit" className="btn btn-accent">
            Отправить
          </button>
        </div>
      </form>
    </section>
  );
}

