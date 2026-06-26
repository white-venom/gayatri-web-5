import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LogoLockup } from "./Logo";

const navigation = [
  { name: "Products", href: "/products" },
  { name: "Brands", href: "/brands" },
  { name: "About", href: "/about" },
  { name: "Team", href: "/team" },
  { name: "Gallery", href: "/gallery" },
  { name: "Insights", href: "/blog" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    location.pathname === path || (path !== "/" && location.pathname.startsWith(path));

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "bg-white/90 backdrop-blur-md border-b border-ink/[0.06] py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex justify-between items-center">
        <LogoLockup />

        <nav className="hidden lg:flex items-center space-x-1">
          <div className="flex items-center space-x-1 bg-paper p-1 rounded-full border border-ink/[0.06] mr-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive(item.href) ? "bg-white text-ink shadow-sm" : "text-slate hover:text-ink"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <Link to="/contact" className="text-sm font-semibold text-ink hover:text-moss transition-colors mr-6">
            Contact
          </Link>
          <Link
            to="/bulk-order"
            className="bg-moss text-white px-6 py-3 rounded-full font-medium text-sm shadow-[0_4px_14px_rgba(27,122,82,0.35)] hover:shadow-[0_6px_20px_rgba(27,122,82,0.45)] hover:bg-moss-deep transition-all duration-300 flex items-center group"
          >
            Bulk Enquiry
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </nav>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden relative z-50 p-2 text-ink"
          aria-label="Toggle navigation menu"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isMenuOpen ? "close" : "open"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 top-[72px] z-40 bg-white overflow-y-auto pt-4 px-6 pb-10"
          >
            <div className="flex flex-col space-y-5">
              {[
                ...navigation,
                { name: "Contact", href: "/contact" },
                { name: "Bulk Order", href: "/bulk-order" },
                { name: "Online Order", href: "/online-order" },
              ].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    to={item.href}
                    className={`text-3xl font-heading font-bold ${
                      isActive(item.href) ? "text-moss" : "text-ink"
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </div>
            <div className="mt-10 space-y-2 text-slate">
              <p className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-moss" /> +91 123 456 7890
              </p>
              <p className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-moss" /> info@gayatrient.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
