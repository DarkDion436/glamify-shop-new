import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Truck, RotateCcw, Lock } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const shopByCategory = [
  {
    name: "Skincare",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?q=80&w=300&auto=format&fit=crop",
  },
  {
    name: "Makeup",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=300&auto=format&fit=crop",
  },
  {
    name: "Haircare",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=300&auto=format&fit=crop",
  },
  {
    name: "Fragrance",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=300&auto=format&fit=crop",
  },
  {
    name: "Tools & Brushes",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=300&auto=format&fit=crop",
  },
  {
    name: "Bath & Body",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=300&auto=format&fit=crop",
  },
];

export default function HomePage() {
  return (
    <div>
      <Header active="Home" />

      {/* Hero */}
      <section className="bg-gradient-to-b from-rose-100 to-rose-50">
        <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden order-2 md:order-1">
            <Image
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=900&auto=format&fit=crop"
              alt="Beauty and cosmetics flatlay"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="font-tagline text-rose-500 text-3xl mb-1">
              Unleash Your
            </p>
            <h1 className="font-logo text-5xl md:text-6xl font-semibold text-ink mb-4 leading-tight">
              Natural Glow
            </h1>
            <p className="text-ink/60 mb-6 max-w-sm">
              Premium beauty &amp; cosmetics for every you.
            </p>
            <Link
              href="/shop"
              className="inline-block bg-ink text-white text-sm font-medium tracking-wide uppercase px-7 py-3.5 rounded-lg hover:bg-rose-600 transition"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Feature strip */}
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-rose-200/60">
          {[
            { icon: ShieldCheck, title: "100% Original", sub: "Products" },
            { icon: Truck, title: "Free Shipping", sub: "On orders above $49" },
            { icon: RotateCcw, title: "Easy Returns", sub: "Hassle free returns" },
            { icon: Lock, title: "Secure Payment", sub: "100% safe & secure" },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <f.icon size={26} className="text-rose-500 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-ink">{f.title}</p>
                <p className="text-xs text-ink/50">{f.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop by category */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="font-logo text-3xl text-center text-ink mb-10">
          Shop By Category
        </h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {shopByCategory.map((cat) => (
            <Link
              href={`/shop?category=${encodeURIComponent(cat.name)}`}
              key={cat.name}
              className="flex flex-col items-center gap-3 group"
            >
              <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden ring-2 ring-rose-100 group-hover:ring-rose-300 transition">
                <Image src={cat.image} alt={cat.name} fill className="object-cover" />
              </div>
              <span className="text-xs md:text-sm font-medium text-ink/80 group-hover:text-rose-500 transition text-center">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
