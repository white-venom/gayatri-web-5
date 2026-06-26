import { useState, type FormEvent } from "react";
import { PackageOpen, ShieldCheck, Truck, CheckCircle2 } from "lucide-react";
import { openMailto } from "../lib/mailto";

export default function BulkOrder() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    openMailto("sales@gayatrient.com", `Bulk Order Request — ${form.get("company")}`, [
      ["Company", String(form.get("company") ?? "")],
      ["Industry", String(form.get("industry") ?? "")],
      ["Contact Person", String(form.get("contact") ?? "")],
      ["Email", String(form.get("email") ?? "")],
      ["Requirements", String(form.get("requirements") ?? "")],
      ["Needs MSDS/COA", form.get("msds") ? "Yes" : "No"],
    ]);
    setSent(true);
  }

  return (
    <div className="bg-white py-16 md:py-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-moss font-bold tracking-widest uppercase text-sm mb-2 block">B2B Procurement</span>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">Request Bulk Catalog Pricing</h1>
          <p className="text-lg text-slate">
            Submit your annualised requirements for laboratory chemicals or institutional supplies to
            receive our tiered B2B pricing structure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: PackageOpen, title: "Volume Discounts", desc: "Tiered pricing for annual contracts." },
            { icon: Truck, title: "Priority Dispatch", desc: "Dedicated logistics handling." },
            { icon: ShieldCheck, title: "Dedicated Account", desc: "1-on-1 procurement manager." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-paper p-6 rounded-xl flex items-center shadow-sm border border-ink/[0.06]">
              <Icon className="w-10 h-10 text-moss mr-4 shrink-0" />
              <div>
                <h4 className="font-bold text-ink text-sm">{title}</h4>
                <p className="text-xs text-slate">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-ink/[0.06] overflow-hidden">
          <div className="bg-ink px-8 py-6">
            <h3 className="text-xl font-bold text-white">Bulk Requirements Form</h3>
            <p className="text-white/60 text-sm mt-1">
              Please provide as much detail as possible to speed up the quotation process.
            </p>
          </div>

          {sent ? (
            <div className="p-10">
              <div className="bg-moss-pale border border-moss/20 rounded-xl p-8 flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-moss shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink mb-1">Opening your email client&hellip;</p>
                  <p className="text-sm text-slate">
                    Your bulk requirements have been drafted into an email to our procurement team — send
                    it from your mail app to complete the request.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <form className="p-8 space-y-8" onSubmit={handleSubmit}>
              <div>
                <h4 className="text-lg font-semibold text-ink border-b border-ink/[0.06] pb-2 mb-6">Company Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate mb-2">Company Name *</label>
                    <input name="company" required type="text" className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:border-moss focus:ring-1 focus:ring-moss outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate mb-2">Industry / Sector *</label>
                    <select name="industry" className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:border-moss focus:ring-1 focus:ring-moss outline-none bg-white">
                      <option>Pharmaceuticals</option>
                      <option>Academic / University</option>
                      <option>Healthcare / Clinical</option>
                      <option>Manufacturing</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate mb-2">Contact Person *</label>
                    <input name="contact" required type="text" className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:border-moss focus:ring-1 focus:ring-moss outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate mb-2">Official Email *</label>
                    <input name="email" required type="email" className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:border-moss focus:ring-1 focus:ring-moss outline-none" />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-ink border-b border-ink/[0.06] pb-2 mb-6">Product Requirements</h4>
                <p className="text-sm text-slate/70 mb-4">List the products, required grades, and estimated monthly/annual quantities.</p>
                <textarea
                  name="requirements"
                  rows={6}
                  required
                  placeholder={"e.g.\n1. Methanol, HPLC Grade, 2.5L x 50 bottles/month\n2. Sodium Chloride, AR Grade, 5kg x 10 packs/month"}
                  className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:border-moss focus:ring-1 focus:ring-moss outline-none resize-y"
                />
                <div className="mt-6 flex items-center">
                  <input type="checkbox" id="msds" name="msds" className="w-4 h-4 text-moss border-ink/20 rounded focus:ring-moss mr-3" />
                  <label htmlFor="msds" className="text-sm text-slate">
                    Include Material Safety Data Sheets (MSDS) &amp; COA with the quote.
                  </label>
                </div>
              </div>

              <div className="pt-4 text-right">
                <button type="submit" className="bg-moss text-white px-8 py-4 rounded-lg font-bold hover:bg-moss-deep transition-colors shadow-md w-full md:w-auto">
                  Submit Bulk Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
