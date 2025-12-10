"use client";

import { Product } from "@/types/product";

type Props = {
  product: Product;
};

export default function ShareButton({ product }: Props) {
  const onShare = async () => {
    const url = `${window.location.origin}/products/${product.id}`;
    if (navigator.share) {
      await navigator.share({ title: product.title, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Ссылка скопирована");
    }
  };

  return (
    <button
      type="button"
      onClick={onShare}
      style={{
        border: "1px solid var(--border)",
        background: "transparent",
        borderRadius: 12,
        padding: "8px 10px",
        cursor: "pointer",
      }}
      aria-label="Поделиться"
    >
      <span className="material-icons" style={{ fontSize: 18 }}>
        share
      </span>
    </button>
  );
}

