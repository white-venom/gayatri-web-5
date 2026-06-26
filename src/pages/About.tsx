import { Award, ShieldCheck, Target, Droplets, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <div className="bg-paper min-h-screen">
      <section className="pt-16 pb-16 px-6 lg:px-12 max-w-[1400px] mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-4xl">
          <span className="text-moss font-bold tracking-widest uppercase text-sm mb-5 block">Our Heritage</span>
          <h1 className="text-5xl md:text-6xl font-bold text-ink mb-6 leading-tight tracking-tight">
            Setting the benchmark in <span className="text-moss">scientific supply</span> since 2005.
          </h1>
        </motion.div>
      </section>

      <motion.section
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="px-6 lg:px-12 max-w-[1400px] mx-auto mb-28"
      >
        <div className="w-full h-[42vh] md:h-[52vh] rounded-3xl overflow-hidden relative">
          <img src="/images/lab_analytical.jpeg" alt="Our analytical laboratory" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="absolute bottom-8 left-8 text-white">
            <p className="text-sm uppercase tracking-widest text-white/70 mb-2">Inside Gayatri</p>
            <p className="text-2xl md:text-3xl font-heading font-bold">Our in-house analytical lab</p>
          </div>
        </div>
      </motion.section>

      <section className="px-6 lg:px-12 max-w-[1400px] mx-auto mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-ink mb-8">Precision driven by experience.</h2>
            <div className="space-y-6 text-slate text-lg leading-relaxed">
              <p>
                Founded on the principles of precision and reliability, Gayatri Enterprises began as a
                specialised supplier for select academic institutions. Over two decades, we've expanded
                our portfolio to meet the stringent demands of pharmaceutical, biotechnology, and
                industrial laboratories.
              </p>
              <p>
                Today, we stand as a trusted supply partner carrying thousands of SKUs from globally
                recognised brands, with warehousing capable of keeping critical research uninterrupted.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="bg-white p-8 rounded-3xl border border-ink/[0.06] shadow-sm flex flex-col justify-between">
              <div className="w-14 h-14 bg-paper rounded-2xl flex items-center justify-center text-moss mb-10">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-ink mb-2">ISO 9001:2015</h3>
                <p className="text-sm text-slate">Audited and certified quality management systems.</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-ink p-8 rounded-3xl shadow-sm text-white flex flex-col justify-between">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-moss-light mb-10">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Our Mission</h3>
                <p className="text-sm text-white/60">Empowering discovery through uninterrupted reagent supply.</p>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="sm:col-span-2 bg-white p-8 rounded-3xl border border-ink/[0.06] shadow-sm">
              <ul className="space-y-4">
                {[
                  "Cold-chain logistics for sensitive biologicals",
                  "Hazardous materials handling certified",
                  "Batch & expiry traceability on every product",
                ].map((item) => (
                  <li key={item} className="flex items-center text-ink font-medium text-sm">
                    <CheckCircle className="w-5 h-5 text-moss mr-4 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-white py-28 border-t border-ink/[0.06]">
        <div className="px-6 lg:px-12 max-w-[1400px] mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-ink mb-20 text-center tracking-tight">
            Our <span className="text-moss">Pillars</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
            {[
              { icon: <ShieldCheck className="w-9 h-9" />, title: "Integrity", desc: "Absolute transparency in sourcing and pricing, fostering long-term trust in B2B procurement." },
              { icon: <Award className="w-9 h-9" />, title: "Excellence", desc: "Continuous modernisation of our supply logistics and inventory management." },
              { icon: <Droplets className="w-9 h-9" />, title: "Safety", desc: "Uncompromising standards in the packaging, handling, and transport of volatile compounds." },
            ].map((p) => (
              <div key={p.title} className="text-center group">
                <div className="w-24 h-24 mx-auto rounded-full bg-paper border border-ink/[0.06] flex items-center justify-center mb-8 text-ink group-hover:border-moss group-hover:text-moss transition-all duration-500">
                  {p.icon}
                </div>
                <h4 className="text-2xl font-bold text-ink mb-3">{p.title}</h4>
                <p className="text-slate">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
