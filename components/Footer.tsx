import { ShieldCheck, RotateCcw, Lock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16">
      <div className="border-t border-rose-100 bg-rose-50/50">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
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
      <div className="bg-ink text-white/70 text-center text-xs py-5">
        © {new Date().getFullYear()} Glamify Beauty. All rights reserved.
      </div>
    </footer>
  );
}
