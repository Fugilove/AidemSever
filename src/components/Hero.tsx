import styles from "./Hero.module.css";

type Props = {
  onCategory: (category: string) => void;
};

const quick = ["beauty", "fragrances", "groceries", "smartphones"];

export default function Hero({ onCategory }: Props) {
  return (
    <section className={`${styles.hero} card fade-in`}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>Свежие предложения</p>
        <h1>Онлайн каталог «Северяночка»</h1>
        <p className={styles.subtitle}>
          Минималистичный выбор товаров. Фильтруйте, ищите и добавляйте в корзину то, что
          вам нужно.
        </p>
        <div className={styles.chips}>
          {quick.map((c) => (
            <button key={c} onClick={() => onCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.illustration}>
        <div className={styles.gradient} />
        <p>Найдите своё быстрее</p>
      </div>
    </section>
  );
}

