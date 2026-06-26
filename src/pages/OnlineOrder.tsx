import { useMemo, useState, type FormEvent } from "react";
import { Lock, Plus, Trash2, CheckCircle2, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { openMailto } from "../lib/mailto";

interface CartLine {
  productId: number;
  packSize: string;
  qty: number;
}

export default function OnlineOrder() {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [sent, setSent] = useState(false);

  function addToCart(productId: number, packSize: string) {
    setCart((prev) => {
      const existing = prev.find((l) => l.productId === productId && l.packSize === packSize);
      if (existing) {
        return prev.map((l) => (l === existing ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { productId, packSize, qty: 1 }];
    });
  }

  function updateQty(index: number, qty: number) {
    setCart((prev) => prev.map((l, i) => (i === index ? { ...l, qty: Math.max(1, qty) } : l)));
  }

  function removeLine(index: number) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  const totalItems = useMemo(() => cart.reduce((sum, l) => sum + l.qty, 0), [cart]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const orderLines = cart
      .map((l) => {
        const product = products.find((p) => p.id === l.productId);
        return product ? `${product.name} (${product.cas}) — ${l.packSize} x ${l.qty}` : null;
      })
      .filter(Boolean)
      .join("\n");

    openMailto("orders@gayatrient.com", `Online Order Request — ${form.get("company")}`, [
      ["Name", String(form.get("name") ?? "")],
      ["Company", String(form.get("company") ?? "")],
      ["Email", String(form.get("email") ?? "")],
      ["Order Items", orderLines || "—"],
    ]);
    setSent(true);
  }

  return (
    <div className="bg-paper min-h-screen py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">Online Order</h1>
          <p className="text-lg text-slate">
            Build your order from the catalog below. We'll confirm availability and pricing by email —
            full order tracking, invoices, and negotiation happen through the client portal.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          <div className="bg-white border border-ink/[0.06] rounded-2xl p-8 flex items-start gap-4">
            <span className="w-11 h-11 rounded-full bg-moss-pale flex items-center justify-center text-moss shrink-0">
              <UserPlus className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-ink mb-1">New here?</h3>
              <p className="text-sm text-slate">
                Add items below and submit your first order request. Our team will confirm pricing and
                set you up with client portal access.
              </p>
            </div>
          </div>
          <div className="bg-white border border-ink/[0.06] rounded-2xl p-8 flex items-start gap-4">
            <span className="w-11 h-11 rounded-full bg-ink/5 flex items-center justify-center text-ink/50 shrink-0">
              <Lock className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-bold text-ink mb-1">Existing client?</h3>
              <p className="text-sm text-slate mb-3">
                Track orders, view invoices, and negotiate pricing through the client portal.
              </p>
              <span className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate/50 bg-paper border border-ink/[0.06] px-3 py-1.5 rounded-full">
                Portal launching soon
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {products.map((p) => (
              <ProductPickerCard key={p.id} product={p} onAdd={addToCart} />
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white border border-ink/[0.06] rounded-2xl p-7 shadow-sm">
              <h3 className="font-bold text-ink text-lg mb-1">Your Order Request</h3>
              <p className="text-xs text-slate/60 mb-6">{totalItems} item(s) added</p>

              {sent ? (
                <div className="bg-moss-pale border border-moss/20 rounded-xl p-6 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-moss shrink-0 mt-0.5" />
                  <p className="text-sm text-slate">
                    Your order draft has opened in your email client. Send it and our team will confirm
                    pricing &amp; availability shortly.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <p className="text-sm text-slate/60 py-8 text-center">
                  No items yet — add a product from the catalog.
                </p>
              ) : (
                <>
                  <ul className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-1">
                    {cart.map((line, i) => {
                      const product = products.find((p) => p.id === line.productId);
                      if (!product) return null;
                      return (
                        <li key={`${line.productId}-${line.packSize}`} className="flex items-start justify-between gap-3 text-sm">
                          <div>
                            <p className="font-semibold text-ink">{product.name}</p>
                            <p className="text-slate/60 text-xs">{line.packSize}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <input
                              type="number"
                              min={1}
                              value={line.qty}
                              onChange={(e) => updateQty(i, Number(e.target.value))}
                              className="w-14 px-2 py-1 rounded border border-ink/10 text-center"
                            />
                            <button onClick={() => removeLine(i)} aria-label="Remove item" className="text-slate/40 hover:text-red-500 transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <form onSubmit={handleSubmit} className="space-y-3 pt-5 border-t border-ink/[0.06]">
                    <input name="name" required type="text" placeholder="Your name" className="w-full px-3 py-2.5 rounded-lg border border-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-moss" />
                    <input name="company" required type="text" placeholder="Company / Institution" className="w-full px-3 py-2.5 rounded-lg border border-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-moss" />
                    <input name="email" required type="email" placeholder="Email address" className="w-full px-3 py-2.5 rounded-lg border border-ink/10 text-sm focus:outline-none focus:ring-2 focus:ring-moss" />
                    <button type="submit" className="w-full bg-moss text-white py-3 rounded-lg font-bold hover:bg-moss-deep transition-colors text-sm">
                      Submit Order Request
                    </button>
                  </form>
                </>
              )}

              <p className="text-[11px] text-slate/50 mt-5 leading-relaxed">
                This is a request, not a live checkout — no payment is collected here. Need it urgently?{" "}
                <Link to="/contact" className="text-moss font-medium">Contact us directly</Link>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductPickerCard({
  product,
  onAdd,
}: {
  product: (typeof products)[number];
  onAdd: (productId: number, packSize: string) => void;
}) {
  const [packSize, setPackSize] = useState(product.packSizes[0]);

  return (
    <div className="bg-white border border-ink/[0.06] rounded-2xl p-6 flex flex-col">
      <span className="text-[11px] font-bold text-moss uppercase tracking-widest mb-2">{product.category}</span>
      <h4 className="font-bold text-ink mb-1">{product.name}</h4>
      <p className="text-slate/50 font-mono text-xs mb-4">CAS: {product.cas}</p>

      <div className="mt-auto flex items-center gap-2">
        <select
          value={packSize}
          onChange={(e) => setPackSize(e.target.value)}
          className="flex-grow px-3 py-2 rounded-lg border border-ink/10 text-sm bg-paper focus:outline-none focus:ring-2 focus:ring-moss"
        >
          {product.packSizes.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
        <button
          onClick={() => onAdd(product.id, packSize)}
          className="w-10 h-10 rounded-lg bg-ink text-white flex items-center justify-center hover:bg-moss transition-colors shrink-0"
          aria-label={`Add ${product.name} to order`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
