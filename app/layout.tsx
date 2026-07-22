import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";

export const metadata: Metadata = {
  title: "Glamify Beauty — Premium Beauty & Cosmetics",
  description: "Unleash your natural glow with premium beauty & cosmetics for every you.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-ink antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
