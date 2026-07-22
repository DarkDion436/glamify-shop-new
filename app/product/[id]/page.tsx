"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star, Minus, Plus, Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { useCart } from "@/components/CartContext";
import { notFound } from "next/navigation";

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = products.find((p) => p.id === params.id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
    notFound();
  }

  const similar = products
    .filter((p) => p.category === product!.category && p.id !== product!.id)
    .slice(0, 4);

  return (
    <div>
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-1 text-xs text-ink/50">
        <Link href="/" className="hover:text-rose-500">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link href="/shop" className="hover:text-rose-500">
          Shop
        </Link>
        <ChevronRight size={12} />
        <Link
          href={`/shop?category=${encodeURIComponent(product!.category)}`}
          className="hover:text-rose-500"
        >
          {product!.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink/80">{product!.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-10">
        {/* Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-rose-50/60">
          <Image
            src={product!.image}
            alt={product!.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Details */}
        <div>
          <p className="text-sm font-medium text-rose-500 mb-1">{product!.brand}</p>
          <h1 className="font-logo text-3xl text-ink mb-3">{product!.name}</h1>

          <div className="flex items-center gap-2 mb-4 star-rating">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={15}
                fill={i < Math.round(product!.rating) ? "currentColor" : "none"}
                strokeWidth={1.5}
              />
            ))}
            <span className="text-ink/50 text-sm ml-1">
              {product!.rating} ({product!.reviews} reviews)
            </span>
          </div>

          <p className="text-3xl font-semibold text-ink mb-5">
            ${product!.price.toFixed(2)}
          </p>

          <p className="text-ink/70 text-sm leading-relaxed mb-6">
            {product!.description}
          </p>

          <div className="flex items-center gap-2 mb-6 text-xs text-ink/50">
            <span className="bg-rose-50 text-rose-500 px-2.5 py-1 rounded-full font-medium">
              {product!.category}
            </span>
            <span className="bg-rose-50 text-rose-500 px-2.5 py-1 rounded-full font-medium">
              {product!.subcategory}
            </span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-rose-200 rounded-full">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-3 text-ink/60 hover:text-rose-500"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span className="w-8 text-center text-sm font-medium">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="p-3 text-ink/60 hover:text-rose-500"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
            <button
              onClick={() => {
                for (let i = 0; i < qty; i++) addToCart(product!);
              }}
              className="flex-1 bg-rose-500 text-white font-medium tracking-wide uppercase text-sm py-3.5 rounded-full hover:bg-rose-600 transition"
            >
              Add to Cart
            </button>
            <button
              aria-label="Add to wishlist"
              className="p-3.5 border border-rose-200 rounded-full text-rose-400 hover:text-rose-500 hover:bg-rose-50 transition"
            >
              <Heart size={18} />
            </button>
          </div>

          <div className="border-t border-rose-100 pt-5 text-xs text-ink/50 space-y-1.5">
            <p>100% Original Products</p>
            <p>Free shipping on orders above $49</p>
            <p>Easy, hassle-free returns</p>
          </div>
        </div>
      </div>

      {/* Similar products */}
      {similar.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 pb-16">
          <h2 className="font-logo text-2xl text-ink mb-6">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
