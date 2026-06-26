import { Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import { team } from "../data/team";

export default function Team() {
  return (
    <div className="py-16 md:py-20 bg-paper min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">Our Leadership</h1>
          <p className="text-lg text-slate">
            Meet the team ensuring precision, quality, and reliability in every order.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-ink/[0.06]"
            >
              <div className="h-64 bg-paper relative">
                <img src={member.image} alt={member.name} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-ink mb-1">{member.name}</h3>
                <p className="text-moss font-medium mb-4 text-sm uppercase tracking-wide">{member.role}</p>
                <p className="text-slate mb-6 line-clamp-3">{member.bio}</p>
                <div className="flex space-x-4">
                  <button className="text-slate/60 hover:text-ink transition-colors" aria-label={`${member.name} on LinkedIn`}>
                    <Linkedin className="w-5 h-5" />
                  </button>
                  <button className="text-slate/60 hover:text-ink transition-colors" aria-label={`Email ${member.name}`}>
                    <Mail className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
