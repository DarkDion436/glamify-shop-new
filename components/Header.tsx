"use client";

import Link from "next/link";
import { Search, User, Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartContext";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Skincare", href: "/shop?category=Skincare" },
  { label: "Makeup", href: "/shop?category=Makeup" },
  { label: "Haircare", href: "/shop?category=Haircare" },
  { label: "Fragrance", href: "/shop?category=Fragrance" },
  { label: "Offers", href: "/shop" },
  { label: "Blog", href: "/" },
];

export default function Header({ active }: { active?: string }) {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-rose-100">
      <div className="bg-rose-500 text-white text-center text-xs py-2 tracking-wide">
        FREE SHIPPING ON ORDERS ABOVE $49
      </div>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="shrink-0">
          <div className="font-logo text-2xl font-semibold text-ink leading-none">
            Glamify
          </div>
          <div className="font-tagline text-rose-500 text-sm leading-none -mt-0.5">
            beauty
          </div>
        </Link>

        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full rounded-full border border-rose-200 bg-rose-50/60 py-2.5 pl-4 pr-11 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition"
            />
            <Search
              size={18}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-rose-400"
            />
          </div>
        </div>

        <div className="flex items-center gap-5 text-ink">
          <button aria-label="Account" className="hover:text-rose-500 transition">
            <User size={20} />
          </button>
          <button aria-label="Wishlist" className="hover:text-rose-500 transition">
            <Heart size={20} />
          </button>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative hover:text-rose-500 transition"
          >
            <ShoppingBag size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] font-semibold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      <nav className="hidden md:block border-t border-rose-100">
        <ul className="max-w-7xl mx-auto px-6 flex items-center gap-8 text-[13px] font-medium tracking-wide uppercase text-ink/80 py-3">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`hover:text-rose-500 transition pb-1 border-b-2 ${
                  active === link.label
                    ? "text-rose-500 border-rose-500"
                    : "border-transparent"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
