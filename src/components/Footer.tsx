import { Link } from "react-router-dom";
import { MapPin, Phone, ArrowRight } from "lucide-react";
import { LogoLockup } from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-ink text-white pt-20 pb-10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
          <div className="lg:col-span-4">
            <LogoLockup size="lg" variant="light" className="mb-6" />
            <p className="text-white/60 leading-relaxed max-w-sm mb-6">
              Authorised distributor of laboratory chemicals, analytical reagents, and scientific
              consumables for pharma, academic, and industrial labs since 2005.
            </p>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-heading font-bold mb-5 text-xs tracking-widest uppercase text-white/40">
              Sitemap
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/" className="hover:text-moss-light transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-moss-light transition-colors">About</Link></li>
              <li><Link to="/team" className="hover:text-moss-light transition-colors">Team</Link></li>
              <li><Link to="/products" className="hover:text-moss-light transition-colors">Products</Link></li>
              <li><Link to="/brands" className="hover:text-moss-light transition-colors">Brands</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-heading font-bold mb-5 text-xs tracking-widest uppercase text-white/40">
              Ordering
            </h3>
            <ul className="space-y-3 text-sm text-white/70">
              <li><Link to="/gallery" className="hover:text-moss-light transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="hover:text-moss-light transition-colors">Insights</Link></li>
              <li><Link to="/bulk-order" className="hover:text-moss-light transition-colors">Bulk Order</Link></li>
              <li><Link to="/online-order" className="hover:text-moss-light transition-colors">Online Order</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 lg:col-start-10">
            <h3 className="font-heading font-bold mb-5 text-xs tracking-widest uppercase text-white/40">
              Head Office
            </h3>
            <ul className="space-y-4 text-white/70 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-moss-light shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  123 Lab Street, Science City,
                  <br />
                  Industrial Estate, 400001, India
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-moss-light shrink-0" />
                <span>+91 123 456 7890</span>
              </li>
              <li className="pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center text-moss-light font-bold hover:text-white transition-colors"
                >
                  General Enquiries <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-full border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} Gayatri Enterprises. All rights reserved.</p>
          <span className="text-moss-light font-medium mt-4 md:mt-0">ISO 9001:2015 Certified</span>
        </div>
      </div>
    </footer>
  );
}
