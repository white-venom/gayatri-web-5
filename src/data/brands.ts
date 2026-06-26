export interface Brand {
  name: string;
  desc: string;
  logo?: string;
}

export const brands: Brand[] = [
  { name: "ThermoFisher", desc: "Analytical reagents, lab equipment, and consumables.", logo: "/images/brands/thermofisher.svg" },
  { name: "Rankem", desc: "High purity laboratory chemicals and glassware." },
  { name: "SD Fine", desc: "Extensive range of standard laboratory chemicals." },
  { name: "Whatman", desc: "World leading filter papers and filtration solutions." },
  { name: "Schott", desc: "Premium diagnostic testing and pharmaceutical grade glass.", logo: "/images/brands/schott.svg" },
  { name: "Borosil", desc: "Scientifically calibrated heat-resistant glassware.", logo: "/images/brands/borosil.svg" },
  { name: "Merck", desc: "Pharmaceutical and analytical grade fine chemicals.", logo: "/images/brands/merck.svg" },
  { name: "Fisher Scientific", desc: "Global provider of scientific research supplies.", logo: "/images/brands/fisher-scientific.svg" },
];
