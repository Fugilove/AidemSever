"use client";

import styles from "./Filters.module.css";

type Category = string | { slug?: string; name?: string; url?: string };

type Props = {
  categories: Category[];
  selected: string;
  onSelect: (category: string) => void;
  onReset: () => void;
};

const labelOf = (c: Category) =>
  typeof c === "string" ? c : c.slug || c.name || c.url || "";

export default function Filters({ categories, selected, onSelect, onReset }: Props) {
  return (
    <aside className={`${styles.box} card`}>
      <div className={styles.header}>
        <h3>Категории</h3>
        <button onClick={onReset}>Сбросить</button>
      </div>
      <div className={styles.list}>
        <button
          className={!selected ? styles.active : ""}
          onClick={() => onSelect("")}
        >
          Все
        </button>
        {categories.map((c, idx) => {
          const label = labelOf(c);
          if (!label) return null;
          return (
            <button
              key={`${label}-${idx}`}
              className={selected === label ? styles.active : ""}
              onClick={() => onSelect(label)}
            >
              {label}
            </button>
          );
        })}
      </div>
    </aside>
  );
}

