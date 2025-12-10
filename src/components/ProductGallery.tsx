"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./ProductGallery.module.css";

type Props = {
  images: string[];
  title: string;
};

export default function ProductGallery({ images, title }: Props) {
  const pics = images.length ? images : ["/placeholder.png"];
  const [active, setActive] = useState(0);

  return (
    <div className={styles.wrapper}>
      <div className={styles.thumbs}>
        {pics.slice(0, 5).map((img, idx) => (
          <button
            key={`${img}-${idx}`}
            className={`${styles.thumb} ${active === idx ? styles.active : ""}`}
            onClick={() => setActive(idx)}
            aria-label={`Миниатюра ${idx + 1}`}
          >
            <Image src={img} alt={`${title} ${idx + 1}`} fill sizes="64px" />
          </button>
        ))}
      </div>

      <div className={styles.main}>
        <Image
          src={pics[active]}
          alt={title}
          fill
          sizes="(max-width: 900px) 100vw, 520px"
          priority
        />
      </div>
    </div>
  );
}

