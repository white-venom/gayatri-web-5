import {
  ArrowRight,
  FlaskConical,
  Beaker,
  CheckCircle2,
  TestTube2,
  Microscope,
  Search,
  PackageCheck,
  Snowflake,
  ShieldCheck,
  Truck,
  Award,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { brands } from "../data/brands";
import { team } from "../data/team";

const facilityHighlights = [
  { icon: Snowflake, title: "Climate-Controlled Storage", desc: "Temperature-sensitive reagents stored and dispatched within validated ranges." },
  { icon: ShieldCheck, title: "Batch-Tested Inventory", desc: "Every incoming lot checked against its COA before it reaches the shelf." },
  { icon: Truck, title: "Pan-India Dispatch", desc: "Insulated packaging and route-planned delivery from our central warehouse." },
  { icon: Award, title: "ISO 9001:2015 Floor", desc: "Certified handling and packaging process from receipt through to dispatch." },
];

const sectors = [
  { name: "Pharmaceuticals", desc: "GMP-aligned reagent supply for formulation & QC labs.", icon: <TestTube2 className="h-7 w-7" /> },
  { name: "Academia & Research", desc: "Reliable restocking for university & research labs.", icon: <Microscope className="h-7 w-7" /> },
  { name: "Food & Beverage", desc: "Testing reagents for quality and safety compliance.", icon: <FlaskConical className="h-7 w-7" /> },
  { name: "Manufacturing", desc: "Bulk industrial chemicals with consistent lead times.", icon: <Beaker className="h-7 w-7" /> },
];

function getInitials(name: string) {
  return name
    .replace(/^Dr\.\s*/, "")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } },
};

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center bg-paper pt-12 pb-20">
        <div className="absolute top-0 right-0 w-[55vw] h-[100vh] bg-gradient-to-bl from-moss/10 to-transparent rounded-bl-full blur-3xl pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial="hidden" animate="visible" variants={containerVariants}>
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-ink/10 mb-8 shadow-sm text-sm font-medium text-slate"
            >
              <span className="w-2 h-2 rounded-full bg-moss animate-pulse" />
              <span>Authorised distributor &middot; ISO 9001:2015</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-[4.2rem] font-bold font-heading text-ink leading-[1.08] tracking-tight mb-8"
            >
              Precision Chemistry.<br />
              <span className="text-moss">Delivered</span> Reliably.
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate mb-10 max-w-xl leading-relaxed">
              Gayatri Enterprises supplies laboratory chemicals, analytical reagents, and scientific
              consumables to pharma, academic, and industrial labs — with full CAS-number traceability
              and batch-level quality control.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="bg-ink text-white px-7 py-4 rounded-full font-medium text-base hover:bg-ink-2 transition-all duration-300 flex items-center justify-center group"
              >
                Explore Catalog
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/online-order"
                className="bg-white border border-ink/15 text-ink px-7 py-4 rounded-full font-medium text-base hover:border-moss hover:text-moss transition-all duration-300 text-center flex items-center justify-center"
              >
                Place an Online Order
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <svg viewBox="0 0 400 400" className="w-[420px] h-[420px] text-ink/10 pointer-events-none">
              <ellipse cx="200" cy="200" rx="190" ry="90" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <ellipse cx="200" cy="200" rx="190" ry="90" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(60 200 200)" />
              <ellipse cx="200" cy="200" rx="190" ry="90" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(120 200 200)" />
              <circle cx="65" cy="245" r="5" fill="#1B7A52" />
              <circle cx="335" cy="155" r="5" fill="#0F2C4A" />
              <circle cx="200" cy="60" r="5" fill="#1B7A52" />
              <circle cx="200" cy="200" r="9" fill="#0F2C4A" />
            </svg>
          </motion.div>
        </div>
      </section>

      {/* Brand marquee */}
      <section className="py-14 bg-white border-y border-ink/[0.06]">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate mb-8">
          Trusted brands we supply
        </p>
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[...brands, ...brands].map((brand, i) => (
              <span
                key={i}
                className="font-heading text-2xl md:text-3xl font-bold text-ink/15 hover:text-ink transition-colors whitespace-nowrap px-10"
              >
                {brand.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Bento services */}
      <section className="py-28 bg-paper">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-16 max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-ink mb-5 leading-tight tracking-tight">
              Built for the way labs <span className="text-moss">actually order.</span>
            </h2>
            <p className="text-lg text-slate leading-relaxed">
              Cold-storage warehousing, ISO-compliant handling, and CAS-indexed catalog search across
              our full reagent range.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="md:col-span-2 bg-white rounded-3xl p-10 border border-ink/[0.06] shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-paper border border-ink/[0.06] flex items-center justify-center text-moss mb-8">
                <FlaskConical className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-ink mb-3">Analytical Reagents</h3>
                <p className="text-slate max-w-lg">
                  High-purity AR/LR/HPLC grade reagents with full CAS-number listings and batch/expiry
                  tracking on every product page.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-ink text-white rounded-3xl p-10 shadow-sm flex flex-col justify-between"
            >
              <div className="text-moss-light">
                <span className="text-5xl font-bold">1500+</span>
                <span className="block text-sm uppercase tracking-widest mt-2 opacity-70">SKUs in Stock</span>
              </div>
              <p className="text-sm text-white/60">LR/AR/HPLC grade chemicals for institutions and industry alike.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-3xl p-10 border border-ink/[0.06] shadow-sm flex flex-col justify-between"
            >
              <div className="w-14 h-14 rounded-2xl bg-paper border border-ink/[0.06] flex items-center justify-center text-ink mb-8">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-ink mb-2">ISO 9001:2015</h3>
                <p className="text-slate text-sm">Certified quality management across procurement and dispatch.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-2 bg-white rounded-3xl p-10 border border-moss/20 shadow-sm flex items-center justify-between hover:border-moss transition-all duration-500"
            >
              <div className="max-w-md">
                <h3 className="text-2xl font-bold text-ink mb-3">Glassware & Consumables</h3>
                <p className="text-slate">
                  Borosilicate glassware, filtration assemblies, and essential lab consumables sourced
                  from trusted manufacturers.
                </p>
              </div>
              <div className="hidden lg:flex w-28 h-28 bg-paper rounded-full border border-ink/[0.06] items-center justify-center">
                <Beaker className="w-11 h-11 text-moss opacity-60" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured reagent / traceability */}
      <section className="py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative flex items-center justify-center order-2 lg:order-1"
          >
            <div className="relative bg-paper rounded-[2rem] shadow-xl shadow-ink/5 p-10 border border-ink/5 w-full max-w-md">
              <img src="/images/reagent-molecule.webp" alt="Reagent bottle with molecular structure" className="w-full h-auto rounded-2xl" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <span className="text-moss font-bold tracking-widest uppercase text-sm mb-5 block">Traceability</span>
            <h2 className="text-3xl md:text-5xl font-bold text-ink mb-6 leading-tight tracking-tight">
              Precision down to the <span className="text-moss">molecule.</span>
            </h2>
            <p className="text-lg text-slate mb-10 leading-relaxed">
              Every product page carries its CAS number, grade, pack size, batch number, and expiry
              date — so your procurement and lab teams agree on the exact specification before the
              order goes out.
            </p>
            <ul className="space-y-5 mb-10">
              {[
                { icon: Search, text: "CAS-indexed catalog search, not just product names" },
                { icon: PackageCheck, text: "Batch & expiry tracking on every reagent we dispatch" },
                { icon: CheckCircle2, text: "AR / LR / HPLC grading listed upfront, no guesswork" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-moss-pale flex items-center justify-center text-moss shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-ink font-medium pt-2">{text}</span>
                </li>
              ))}
            </ul>
            <Link to="/products" className="inline-flex items-center text-moss font-bold hover:text-moss-deep transition-colors">
              View Full Catalog <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-28 bg-paper">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col mb-16 text-center items-center">
            <h2 className="text-3xl md:text-5xl font-bold text-ink mb-5 tracking-tight">Sectors We Serve</h2>
            <p className="text-lg text-slate max-w-2xl">
              Tailored logistics and procurement protocols for high-demand industries.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-3xl p-8 bg-white border border-ink/[0.06] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-moss-pale flex items-center justify-center text-moss mb-8 group-hover:bg-moss group-hover:text-white transition-colors duration-500">
                  {s.icon}
                </div>
                <h4 className="font-bold text-ink text-lg mb-2">{s.name}</h4>
                <p className="text-slate text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facility highlights */}
      <section className="py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
            <div className="max-w-xl">
              <span className="text-moss font-bold tracking-widest uppercase text-sm mb-5 block">Facilities</span>
              <h2 className="text-3xl md:text-5xl font-bold text-ink mb-5 tracking-tight">Built for careful handling</h2>
              <p className="text-lg text-slate leading-relaxed">
                Here's what happens to a reagent before it ever reaches your lab bench.
              </p>
            </div>
            <Link to="/gallery" className="inline-flex items-center text-ink font-bold hover:text-moss transition-colors shrink-0">
              See Our Facilities <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>

          <div className="bg-ink rounded-3xl p-10 md:p-14 relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
              {facilityHighlights.map(({ icon: Icon, title, desc }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-moss-light mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-white mb-2">{title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team preview */}
      <section className="py-28 bg-paper">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <span className="text-moss font-bold tracking-widest uppercase text-sm mb-5 block">Our People</span>
          <h2 className="text-3xl md:text-5xl font-bold text-ink mb-16 tracking-tight">
            The team behind every order
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {team.slice(0, 4).map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group"
              >
                <div className="w-24 h-24 md:w-28 md:h-28 mx-auto rounded-full bg-gradient-to-br from-ink to-ink-2 group-hover:from-moss group-hover:to-moss-deep flex items-center justify-center text-white text-2xl font-bold shadow-md mb-5 transition-all duration-500">
                  {getInitials(member.name)}
                </div>
                <h4 className="font-bold text-ink">{member.name}</h4>
                <p className="text-moss text-sm font-medium">{member.role}</p>
              </motion.div>
            ))}
          </div>

          <Link
            to="/team"
            className="inline-flex items-center mt-16 bg-ink text-white px-7 py-4 rounded-full font-medium hover:bg-ink-2 transition-all duration-300"
          >
            Meet the Full Team <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-ink relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="max-w-[900px] mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Ready to streamline
              <br />
              your <span className="text-moss-light">procurement?</span>
            </h2>
            <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
              Talk to our team for volume pricing, or browse the catalog and submit a quote request today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/bulk-order" className="bg-moss text-white px-9 py-4 rounded-full font-medium text-base hover:bg-moss-light transition-all duration-300 flex items-center justify-center">
                Request Bulk Pricing
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/contact" className="border border-white/20 text-white px-9 py-4 rounded-full font-medium text-base hover:bg-white/10 transition-all duration-300 flex items-center justify-center">
                Talk to Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
