"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { Product } from "@/lib/products";
import { useCart } from "@/components/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white rounded-2xl border border-rose-100 shadow-card overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all">
      <button
        aria-label="Add to wishlist"
        className="absolute top-3 right-3 z-10 bg-white/90 rounded-full p-2 text-rose-400 hover:text-rose-500 shadow-sm"
      >
        <Heart size={16} />
      </button>
      <Link href={`/product/${product.id}`} className="relative aspect-square bg-rose-50/60 block">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </Link>
      <div className="p-4">
        <p className="text-xs font-medium text-ink/50 mb-0.5">{product.brand}</p>
        <Link href={`/product/${product.id}`}>
          <h3 className="text-sm font-semibold text-ink leading-snug mb-1.5 line-clamp-1 hover:text-rose-500 transition">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mb-2 star-rating">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              fill={i < Math.round(product.rating) ? "currentColor" : "none"}
              strokeWidth={1.5}
            />
          ))}
          <span className="text-ink/50 text-xs ml-1">({product.rating})</span>
        </div>
        <div className="flex items-center justify-between mb-2.5">
          <span className="font-semibold text-ink">${product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className="text-xs font-medium bg-rose-500 text-white rounded-full px-3 py-1.5 hover:bg-rose-600 transition"
          >
            Add
          </button>
        </div>
        <Link
          href={`/product/${product.id}`}
          className="block text-center text-xs font-medium text-rose-500 border border-rose-200 rounded-full py-1.5 hover:bg-rose-50 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
