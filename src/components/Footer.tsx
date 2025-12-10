import styles from "./Footer.module.css";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={`${styles.footer} card`}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <p className={styles.logo}>Северяночка</p>
            <p className={styles.text}>Онлайн-каталог и быстрая доставка.</p>
            <div className={styles.socials}>
              <span className="material-icons">telegram</span>
              <span className="material-icons">facebook</span>
              <span className="material-icons">public</span>
            </div>
          </div>
          <div>
            <p className={styles.head}>Меню</p>
            <nav className={styles.links}>
              <Link href="/">Каталог</Link>
              <Link href="/">Акции</Link>
              <Link href="/">Блог</Link>
              <Link href="/">Контакты</Link>
            </nav>
          </div>
          <div>
            <p className={styles.head}>Поддержка</p>
            <p className={styles.text}>8 800 000-00-00</p>
            <p className={styles.text}>support@severyanochka.ru</p>
          </div>
          <div>
            <p className={styles.head}>Документы</p>
            <p className={styles.text}>© 2025 Северяночка</p>
            <p className={styles.text}>Политика конфиденциальности</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

