"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Smartphone, MessageCircle, Loader2, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/components/CartContext";

const steps = ["Shipping", "Payment", "Review & Place Order"];
const USD_TO_KES = 130;
const STORE_WHATSAPP_NUMBER = "254700000000"; // replace with your store's WhatsApp number

type PaymentMethod = "mpesa" | "whatsapp";

export default function CheckoutPage() {
  const { items, subtotal, shipping, tax, total, itemCount } = useCart();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zip: "",
    save: false,
  });
  const [method, setMethod] = useState<PaymentMethod>("mpesa");
  const [mpesaPhone, setMpesaPhone] = useState("");
  const [mpesaStatus, setMpesaStatus] = useState<"idle" | "requesting" | "sent">("idle");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const update = (key: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const totalKes = Math.round(total * USD_TO_KES);

  const whatsappMessage = encodeURIComponent(
    `Hi Glamify Beauty! I'd like to place an order:\n\n` +
      items.map((i) => `• ${i.product.name} x${i.qty} - $${(i.product.price * i.qty).toFixed(2)}`).join("\n") +
      `\n\nTotal: $${total.toFixed(2)} (KES ${totalKes.toLocaleString()})` +
      `\n\nDeliver to: ${form.fullName || "—"}, ${form.address || "—"}, ${form.city || "—"}` +
      `\nPhone: ${form.phone || "—"}`
  );
  const whatsappLink = `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  const requestMpesaPush = () => {
    if (!mpesaPhone) return;
    setMpesaStatus("requesting");
    setTimeout(() => setMpesaStatus("sent"), 1800);
  };

  return (
    <div>
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stepper */}
        <div className="flex items-center justify-center gap-4 mb-10 flex-wrap">
          {steps.map((label, i) => (
            <div key={label} className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                    i <= step ? "bg-rose-500 text-white" : "bg-rose-100 text-rose-400"
                  }`}
                >
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span
                  className={`text-sm font-medium ${
                    i === step ? "text-rose-500" : "text-ink/60"
                  }`}
                >
                  {label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <span className="text-rose-200 text-sm">- - - -</span>
              )}
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-[1fr_340px] gap-8">
          {/* Form area */}
          <div className="bg-white border border-rose-100 rounded-2xl p-6 shadow-card">
            {step === 0 && (
              <>
                <h2 className="font-logo text-xl text-ink mb-6">
                  Shipping Information
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={(v) => update("fullName", v)}
                    full
                  />
                  <Field
                    label="Phone Number"
                    placeholder="Enter your phone number"
                    value={form.phone}
                    onChange={(v) => update("phone", v)}
                    full
                  />
                  <Field
                    label="Address"
                    placeholder="House no., Street name, Area"
                    value={form.address}
                    onChange={(v) => update("address", v)}
                    full
                  />
                  <Field
                    label="Apartment, suite, unit (optional)"
                    placeholder="Apartment, suite, unit (optional)"
                    value={form.apartment}
                    onChange={(v) => update("apartment", v)}
                    full
                    labelHidden
                  />
                  <Field
                    label="City"
                    placeholder="Enter city"
                    value={form.city}
                    onChange={(v) => update("city", v)}
                  />
                  <div>
                    <label className="text-sm font-medium text-ink block mb-1.5">
                      State / Province
                    </label>
                    <select
                      value={form.state}
                      onChange={(e) => update("state", e.target.value)}
                      className="w-full border border-rose-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition"
                    >
                      <option value="">Select county</option>
                      <option>Nairobi</option>
                      <option>Mombasa</option>
                      <option>Kisumu</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <Field
                    label="ZIP / Postal Code"
                    placeholder="Enter postal code"
                    value={form.zip}
                    onChange={(v) => update("zip", v)}
                  />
                </div>
                <label className="flex items-center gap-2 mt-5 text-sm text-ink/70">
                  <input
                    type="checkbox"
                    checked={form.save}
                    onChange={(e) => update("save", e.target.checked)}
                    className="accent-rose-500"
                  />
                  Save this information for next time
                </label>
                <button
                  onClick={() => {
                    setMpesaPhone(form.phone);
                    setStep(1);
                  }}
                  className="w-full mt-6 bg-rose-500 text-white font-medium tracking-wide uppercase text-sm py-3.5 rounded-full hover:bg-rose-600 transition"
                >
                  Continue to Payment
                </button>
              </>
            )}

            {step === 1 && (
              <>
                <h2 className="font-logo text-xl text-ink mb-2">Payment Method</h2>
                <p className="text-sm text-ink/50 mb-6">
                  Choose how you'd like to pay for your order.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <button
                    onClick={() => setMethod("mpesa")}
                    className={`text-left p-4 rounded-xl border-2 transition ${
                      method === "mpesa"
                        ? "border-rose-500 bg-rose-50"
                        : "border-rose-100 hover:border-rose-200"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Smartphone size={18} className="text-green-600" />
                      <span className="font-semibold text-ink text-sm">M-Pesa</span>
                    </div>
                    <p className="text-xs text-ink/50">
                      Pay instantly with an M-Pesa STK push to your phone.
                    </p>
                  </button>
                  <button
                    onClick={() => setMethod("whatsapp")}
                    className={`text-left p-4 rounded-xl border-2 transition ${
                      method === "whatsapp"
                        ? "border-rose-500 bg-rose-50"
                        : "border-rose-100 hover:border-rose-200"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <MessageCircle size={18} className="text-green-600" />
                      <span className="font-semibold text-ink text-sm">WhatsApp</span>
                    </div>
                    <p className="text-xs text-ink/50">
                      Send your order to our team and complete payment on chat.
                    </p>
                  </button>
                </div>

                {method === "mpesa" && (
                  <div className="bg-rose-50/60 border border-rose-100 rounded-xl p-5">
                    <label className="text-sm font-medium text-ink block mb-1.5">
                      M-Pesa Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. 0712 345 678"
                      value={mpesaPhone}
                      onChange={(e) => {
                        setMpesaPhone(e.target.value);
                        setMpesaStatus("idle");
                      }}
                      className="w-full border border-rose-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition mb-4"
                    />
                    <div className="flex items-center justify-between text-sm text-ink/70 mb-4">
                      <span>Amount to pay</span>
                      <span className="font-semibold text-ink">
                        KES {totalKes.toLocaleString()}
                      </span>
                    </div>

                    {mpesaStatus === "idle" && (
                      <button
                        onClick={requestMpesaPush}
                        disabled={!mpesaPhone}
                        className="w-full bg-green-600 disabled:opacity-50 text-white font-medium text-sm py-3 rounded-full hover:bg-green-700 transition"
                      >
                        Send STK Push to My Phone
                      </button>
                    )}
                    {mpesaStatus === "requesting" && (
                      <div className="flex items-center justify-center gap-2 text-sm text-ink/60 py-3">
                        <Loader2 size={16} className="animate-spin" />
                        Enter your M-Pesa PIN on your phone to confirm...
                      </div>
                    )}
                    {mpesaStatus === "sent" && (
                      <div className="flex items-center justify-center gap-2 text-sm text-green-700 py-3 bg-green-50 rounded-lg">
                        <CheckCircle2 size={16} />
                        Payment request confirmed
                      </div>
                    )}
                  </div>
                )}

                {method === "whatsapp" && (
                  <div className="bg-rose-50/60 border border-rose-100 rounded-xl p-5">
                    <p className="text-sm text-ink/70 mb-4">
                      We'll open WhatsApp with your order details pre-filled. Our team
                      will confirm availability and share payment instructions in chat.
                    </p>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-green-600 text-white font-medium text-sm py-3 rounded-full hover:bg-green-700 transition"
                    >
                      <MessageCircle size={16} />
                      Continue on WhatsApp
                    </a>
                  </div>
                )}

                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setStep(0)}
                    className="flex-1 border border-rose-200 text-ink font-medium text-sm py-3.5 rounded-full hover:bg-rose-50 transition"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(2)}
                    disabled={method === "mpesa" && mpesaStatus !== "sent"}
                    className="flex-1 bg-rose-500 disabled:opacity-40 text-white font-medium tracking-wide uppercase text-sm py-3.5 rounded-full hover:bg-rose-600 transition"
                  >
                    Review Order
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="font-logo text-xl text-ink mb-6">Review &amp; Place Order</h2>
                {orderPlaced ? (
                  <div className="text-center py-8">
                    <CheckCircle2 size={40} className="text-green-600 mx-auto mb-3" />
                    <p className="font-semibold text-ink mb-1">Order placed!</p>
                    <p className="text-sm text-ink/60 mb-6">
                      {method === "mpesa"
                        ? "We've received your M-Pesa payment and will start preparing your order."
                        : "Check WhatsApp to finish confirming your order with our team."}
                    </p>
                    <Link
                      href="/shop"
                      className="inline-block bg-rose-500 text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-rose-600 transition"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3 text-sm mb-6">
                      <div className="flex justify-between">
                        <span className="text-ink/50">Deliver to</span>
                        <span className="text-ink text-right">
                          {form.fullName || "—"}, {form.address || "—"}, {form.city || "—"}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink/50">Phone</span>
                        <span className="text-ink">{form.phone || "—"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-ink/50">Payment method</span>
                        <span className="text-ink capitalize">
                          {method === "mpesa" ? "M-Pesa" : "WhatsApp"}
                        </span>
                      </div>
                      {method === "mpesa" && (
                        <div className="flex justify-between">
                          <span className="text-ink/50">M-Pesa number</span>
                          <span className="text-ink">{mpesaPhone || "—"}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => setStep(1)}
                        className="flex-1 border border-rose-200 text-ink font-medium text-sm py-3.5 rounded-full hover:bg-rose-50 transition"
                      >
                        Back
                      </button>
                      <button
                        onClick={() => setOrderPlaced(true)}
                        className="flex-1 bg-rose-500 text-white font-medium tracking-wide uppercase text-sm py-3.5 rounded-full hover:bg-rose-600 transition"
                      >
                        Place Order
                      </button>
                    </div>
                  </>
                )}
              </>
            )}
          </div>

          {/* Order summary */}
          <div className="bg-rose-50/60 border border-rose-100 rounded-2xl p-6 h-fit">
            <h2 className="font-logo text-xl text-ink mb-5">Order Summary</h2>
            <div className="space-y-4 mb-5">
              {items.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-white shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink truncate">
                      {product.name}
                    </p>
                    <p className="text-xs text-ink/50">Qty: {qty}</p>
                  </div>
                  <p className="text-sm font-semibold text-ink">
                    ${(product.price * qty).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-rose-200 pt-4 space-y-3 text-sm text-ink/70">
              <div className="flex justify-between">
                <span>Subtotal ({itemCount} items)</span>
                <span className="text-ink font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax</span>
                <span className="text-ink font-medium">${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="border-t border-rose-200 my-4" />
            <div className="flex justify-between font-semibold text-ink text-base mb-1">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <p className="text-xs text-ink/40 mb-5">≈ KES {totalKes.toLocaleString()}</p>
            <p className="text-xs text-ink/50 mb-2">We accept</p>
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
      </div>

      <Footer />
    </div>
  );
}

function Field({
  label,
  placeholder,
  value,
  onChange,
  full,
  labelHidden,
}: {
  label: string;
  placeholder: string;
  value?: string;
  onChange?: (v: string) => void;
  full?: boolean;
  labelHidden?: boolean;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      {!labelHidden && (
        <label className="text-sm font-medium text-ink block mb-1.5">{label}</label>
      )}
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full border border-rose-200 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-100 transition placeholder:text-ink/30"
      />
    </div>
  );
}
