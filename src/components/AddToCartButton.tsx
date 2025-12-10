"use client";

import { useCartStore } from "@/lib/cart-store";
import { Product } from "@/types/product";

export default function AddToCartButton({ product }: { product: Product }) {
  const add = useCartStore((s) => s.add);
  return (
    <button
      onClick={() => add(product, 1)}
      style={{
        background: "var(--primary)",
        color: "#fff",
        border: "none",
        borderRadius: 12,
        padding: "12px 14px",
        fontWeight: 700,
        cursor: "pointer",
      }}
    >
      В корзину
    </button>
  );
}

