import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Clock, CheckCircle2 } from "lucide-react";
import { openMailto } from "../lib/mailto";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    openMailto("sales@gayatrient.com", `Enquiry: ${form.get("subject")}`, [
      ["Name", String(form.get("name") ?? "")],
      ["Company", String(form.get("company") ?? "")],
      ["Email", String(form.get("email") ?? "")],
      ["Phone", String(form.get("phone") ?? "")],
      ["Message", String(form.get("message") ?? "")],
    ]);
    setSent(true);
  }

  return (
    <div className="bg-paper py-16 md:py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">Contact Us</h1>
          <p className="text-lg text-slate">
            Our team is ready to assist with technical queries, MSDS requests, and procurement timelines.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-2xl shadow-sm overflow-hidden border border-ink/[0.06] pb-12 lg:pb-0">
          <div className="bg-ink text-white p-10 md:p-14 lg:w-2/5">
            <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
            <p className="text-white/60 mb-12">For urgent requirements, contact our dispatch hotline directly.</p>

            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-moss-light mr-4 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Head Office &amp; Warehouse</h4>
                  <p className="text-white/60 leading-relaxed">
                    123 Lab Street, Science City,
                    <br />
                    Industrial Estate, 400001, India
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-moss-light mr-4 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Phone</h4>
                  <p className="text-white/60">+91 123 456 7890 (Sales)</p>
                  <p className="text-white/60">+91 098 765 4321 (Support)</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-6 h-6 text-moss-light mr-4 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Email</h4>
                  <p className="text-white/60">sales@gayatrient.com</p>
                  <p className="text-white/60">info@gayatrient.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="w-6 h-6 text-moss-light mr-4 shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg mb-1">Operating Hours</h4>
                  <p className="text-white/60">Monday – Saturday, 9:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 md:p-14 lg:w-3/5">
            <h2 className="text-3xl font-bold text-ink mb-8">Send an Enquiry</h2>

            {sent ? (
              <div className="bg-moss-pale border border-moss/20 rounded-xl p-8 flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-moss shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ink mb-1">Opening your email client&hellip;</p>
                  <p className="text-sm text-slate">
                    We've drafted an email to our sales team with your details. Hit send from your mail
                    app to complete the enquiry.
                  </p>
                </div>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Full Name *</label>
                    <input name="name" required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:ring-2 focus:ring-moss focus:border-transparent bg-paper" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Company / Institution *</label>
                    <input name="company" required type="text" placeholder="Science Labs Inc." className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:ring-2 focus:ring-moss focus:border-transparent bg-paper" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Email Address *</label>
                    <input name="email" required type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:ring-2 focus:ring-moss focus:border-transparent bg-paper" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-2">Phone Number</label>
                    <input name="phone" type="tel" placeholder="+91..." className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:ring-2 focus:ring-moss focus:border-transparent bg-paper" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Subject</label>
                  <select name="subject" className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:ring-2 focus:ring-moss focus:border-transparent bg-paper text-slate">
                    <option>General Enquiry</option>
                    <option>Product Pricing</option>
                    <option>Technical Support</option>
                    <option>MSDS Request</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink mb-2">Message *</label>
                  <textarea name="message" required rows={5} placeholder="How can we assist you?" className="w-full px-4 py-3 rounded-lg border border-ink/10 focus:outline-none focus:ring-2 focus:ring-moss focus:border-transparent bg-paper resize-none" />
                </div>

                <button type="submit" className="w-full bg-ink text-white py-4 rounded-lg font-bold hover:bg-ink-2 transition-colors">
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
