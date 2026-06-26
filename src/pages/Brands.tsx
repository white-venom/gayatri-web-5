import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { brands } from "../data/brands";

export default function Brands() {
  return (
    <div className="bg-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-6">Our Partner Brands</h1>
          <p className="text-lg text-slate">
            We are authorised distributors and supply partners for trusted manufacturers in science
            and industrial chemicals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <div key={brand.name} className="border border-ink/[0.06] bg-paper rounded-xl p-8 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col group">
              <div className="h-24 bg-white rounded-lg mb-6 flex items-center justify-center border border-ink/[0.04] p-4">
                {brand.logo ? (
                  <img src={brand.logo} alt={`${brand.name} logo`} className="max-h-full max-w-full object-contain" />
                ) : (
                  <span className="font-heading font-bold text-2xl text-ink/20 group-hover:text-ink transition-colors">
                    {brand.name}
                  </span>
                )}
              </div>
              <h3 className="font-heading font-bold text-xl text-ink mb-3">{brand.name}</h3>
              <p className="text-slate text-sm mb-6 flex-grow">{brand.desc}</p>
              <Link to="/products" className="text-moss font-medium flex items-center hover:text-moss-deep">
                View catalog <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          ))}

          <div className="border-2 border-dashed border-ink/15 rounded-xl p-8 flex flex-col items-center justify-center text-center">
            <h3 className="font-heading font-bold text-lg text-ink mb-2">Looking for a specific brand?</h3>
            <p className="text-slate text-sm mb-6">We source from specialised chemical manufacturers globally.</p>
            <Link to="/contact" className="bg-ink text-white px-6 py-2 rounded font-medium hover:bg-ink-2 transition-colors w-full">
              Contact Procurement
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
