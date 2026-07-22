"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  Trash2,
  ChevronLeft,
  ShieldCheck,
  RotateCcw,
  Lock,
  Smartphone,
  MessageCircle,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQty, subtotal, shipping, tax, total, itemCount } =
    useCart();

  return (
    <div>
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-logo text-2xl text-ink">Your Cart ({itemCount})</h1>
          <Link
            href="/shop"
            className="flex items-center gap-1 text-sm text-ink/60 hover:text-rose-500 transition"
          >
            <ChevronLeft size={16} />
            Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-ink/50 mb-6">Your cart is empty.</p>
            <Link
              href="/shop"
              className="bg-rose-500 text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-rose-600 transition"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-[1fr_340px] gap-8">
            {/* Items */}
            <div className="space-y-4">
              {items.map(({ product, qty }) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 bg-white border border-rose-100 rounded-2xl p-4 shadow-card"
                >
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-rose-50 shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-ink text-sm">{product.brand}</p>
                    <p className="text-ink/50 text-sm">{product.name}</p>
                  </div>
                  <p className="hidden sm:block text-sm font-medium text-ink/70 w-16">
                    ${product.price.toFixed(2)}
                  </p>
                  <div className="flex items-center border border-rose-200 rounded-full">
                    <button
                      onClick={() => updateQty(product.id, qty - 1)}
                      className="p-2 text-ink/60 hover:text-rose-500"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{qty}</span>
                    <button
                      onClick={() => updateQty(product.id, qty + 1)}
                      className="p-2 text-ink/60 hover:text-rose-500"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-semibold text-ink w-16 text-right">
                    ${(product.price * qty).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    aria-label="Remove item"
                    className="text-rose-300 hover:text-rose-500 transition"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="bg-rose-50/60 border border-rose-100 rounded-2xl p-6 h-fit">
              <h2 className="font-logo text-xl text-ink mb-5">Order Summary</h2>
              <div className="space-y-3 text-sm text-ink/70">
                <div className="flex justify-between">
                  <span>Subtotal ({itemCount} items)</span>
                  <span className="text-ink font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-start">
                  <span>Shipping</span>
                  <div className="text-right">
                    <span className="text-green-600 font-medium">
                      {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                    {shipping === 0 && (
                      <p className="text-[11px] text-ink/40">
                        You are eligible for free shipping!
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax</span>
                  <span className="text-ink font-medium">${tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="border-t border-rose-200 my-4" />
              <div className="flex justify-between font-semibold text-ink text-base mb-5">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Link
                href="/checkout"
                className="block text-center bg-rose-500 text-white font-medium tracking-wide uppercase text-sm py-3.5 rounded-full hover:bg-rose-600 transition"
              >
                Proceed to Checkout
              </Link>
              <p className="text-xs text-ink/50 mt-4 mb-2">Pay via</p>
              <div className="flex gap-2 text-xs font-semibold">
                <span className="flex items-center gap-1 bg-white border border-rose-100 rounded-full px-3 py-1.5 text-green-700">
                  <Smartphone size={13} /> M-Pesa
                </span>
                <span className="flex items-center gap-1 bg-white border border-rose-100 rounded-full px-3 py-1.5 text-green-700">
                  <MessageCircle size={13} /> WhatsApp
                </span>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-rose-100 text-sm">
          <div className="flex items-center gap-3">
            <ShieldCheck size={22} className="text-rose-500" />
            <div>
              <p className="font-semibold text-ink">100% Original</p>
              <p className="text-ink/60 text-xs">Products</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RotateCcw size={22} className="text-rose-500" />
            <div>
              <p className="font-semibold text-ink">Easy Returns</p>
              <p className="text-ink/60 text-xs">Hassle free returns</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Lock size={22} className="text-rose-500" />
            <div>
              <p className="font-semibold text-ink">Secure Payment</p>
              <p className="text-ink/60 text-xs">100% safe &amp; secure</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
