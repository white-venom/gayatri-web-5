import { useState } from "react";
import { galleryImages } from "../data/gallery";

const filters = ["All", "Laboratories", "Logistics", "Products", "Company", "Certifications"];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const visible = active === "All" ? galleryImages : galleryImages.filter((img) => img.category === active);

  return (
    <div className="py-16 md:py-20 bg-paper min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">Facility Gallery</h1>
          <p className="text-lg text-slate">
            A look inside our ISO 9001 certified labs, packaging floor, and logistics network.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActive(filter)}
              className={`px-6 py-2 rounded-full border text-sm font-medium transition-all ${
                active === filter
                  ? "bg-ink text-white border-ink"
                  : "border-ink/15 bg-white text-slate hover:border-ink hover:text-ink"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((img) => (
            <div key={img.title} className="group relative rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer">
              <div className="aspect-[4/3] bg-ink/5 relative">
                <img src={img.url} alt={img.title} className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="absolute inset-0 bg-ink opacity-0 group-hover:opacity-90 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                <span className="text-moss-light text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  {img.category}
                </span>
                <h3 className="text-white font-heading font-bold text-xl transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                  {img.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
