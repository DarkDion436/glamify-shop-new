"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronRight, ChevronDown } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, categoryTree, brands } from "@/lib/products";

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopContent />
    </Suspense>
  );
}

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [openCategories, setOpenCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(200);
  const [sort, setSort] = useState("newest");

  const toggleCategoryOpen = (cat: string) => {
    setOpenCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const toggle = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(
      list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
    );
  };

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      const subOk =
        selectedSubcategories.length === 0 || selectedSubcategories.includes(p.subcategory);
      const brandOk =
        selectedBrands.length === 0 ||
        selectedBrands.some((b) => p.brand.toLowerCase().includes(b.toLowerCase()));
      const priceOk = p.price <= maxPrice;
      return subOk && brandOk && priceOk;
    });
    if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [selectedSubcategories, selectedBrands, maxPrice, sort]);

  return (
    <div>
      <Header active="Shop" />

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-1 text-xs text-ink/50">
        <Link href="/" className="hover:text-rose-500">
          Home
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink/80">Shop</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-16 grid md:grid-cols-[260px_1fr] gap-8">
        {/* Sidebar */}
        <aside className="space-y-8">
          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase text-ink mb-4">
              Categories
            </h3>
            <ul className="space-y-1 text-sm">
              {Object.entries(categoryTree).map(([cat, subcats]) => {
                const isOpen = openCategories.includes(cat);
                const activeCount = subcats.filter((s) =>
                  selectedSubcategories.includes(s)
                ).length;
                return (
                  <li key={cat} className="border-b border-rose-50 last:border-0 pb-1">
                    <button
                      onClick={() => toggleCategoryOpen(cat)}
                      className={`flex items-center justify-between w-full py-2 text-left font-medium hover:text-rose-500 transition ${
                        activeCount > 0 ? "text-rose-500" : "text-ink/80"
                      }`}
                    >
                      <span>
                        {cat}
                        {activeCount > 0 && (
                          <span className="ml-1.5 text-xs text-rose-400">
                            ({activeCount})
                          </span>
                        )}
                      </span>
                      <ChevronDown
                        size={15}
                        className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="pl-1 pb-2 space-y-2">
                        {subcats.map((sub) => (
                          <li key={sub} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id={sub}
                              checked={selectedSubcategories.includes(sub)}
                              onChange={() =>
                                toggle(
                                  selectedSubcategories,
                                  sub,
                                  setSelectedSubcategories
                                )
                              }
                              className="accent-rose-500"
                            />
                            <label
                              htmlFor={sub}
                              className="text-ink/60 hover:text-rose-500 transition cursor-pointer"
                            >
                              {sub}
                            </label>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase text-ink mb-4">
              Price Range
            </h3>
            <input
              type="range"
              min={0}
              max={200}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
            <div className="flex justify-between text-xs text-ink/50 mt-1">
              <span>$0</span>
              <span>${maxPrice}</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wide uppercase text-ink mb-4">
              Brand
            </h3>
            <ul className="space-y-2.5 text-sm text-ink/70">
              {brands.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={b}
                    checked={selectedBrands.includes(b)}
                    onChange={() => toggle(selectedBrands, b, setSelectedBrands)}
                    className="accent-rose-500"
                  />
                  <label htmlFor={b} className="cursor-pointer">
                    {b}
                  </label>
                </li>
              ))}
            </ul>
            <button
              onClick={() => {
                setSelectedSubcategories([]);
                setSelectedBrands([]);
                setMaxPrice(200);
              }}
              className="text-rose-500 text-xs font-medium mt-3 hover:underline"
            >
              Clear filters
            </button>
          </div>
        </aside>

        {/* Product grid */}
        <div>
          <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
            <div>
              <h1 className="font-logo text-3xl text-ink">All Products</h1>
              <p className="text-ink/50 text-sm mt-1">
                Discover our premium beauty &amp; cosmetics collection.
              </p>
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="border border-rose-200 rounded-full text-sm px-4 py-2 outline-none focus:border-rose-400"
            >
              <option value="newest">Sort by: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {selectedSubcategories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-5">
              {selectedSubcategories.map((sub) => (
                <button
                  key={sub}
                  onClick={() =>
                    toggle(selectedSubcategories, sub, setSelectedSubcategories)
                  }
                  className="text-xs bg-rose-50 text-rose-500 border border-rose-200 rounded-full px-3 py-1.5 hover:bg-rose-100 transition"
                >
                  {sub} ×
                </button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <p className="text-ink/50 text-sm py-16 text-center">
              No products match your filters.
            </p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
