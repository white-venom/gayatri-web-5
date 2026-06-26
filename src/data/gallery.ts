export interface GalleryImage {
  title: string;
  category: string;
  url: string;
}

export const galleryImages: GalleryImage[] = [
  { title: "In-House Analytical Lab", category: "Laboratories", url: "/images/lab_analytical.jpeg" },
  { title: "Quality Control Bench", category: "Laboratories", url: "/images/lab_2.jpeg" },
  { title: "Compliance & Batch Testing", category: "Certifications", url: "/images/lab_compliance.jpeg" },
  { title: "Precision Reagent Handling", category: "Products", url: "/images/gallery_7.jpeg" },
  { title: "Secure Packaging & Dispatch", category: "Logistics", url: "/images/industry_chem.jpeg" },
  { title: "Delivery Fleet on the Highway", category: "Logistics", url: "/images/lab_warehouse.jpeg" },
  { title: "Cross-Country Distribution", category: "Logistics", url: "/images/gallery_5.jpeg" },
  { title: "Team Strategy Session", category: "Company", url: "/images/lab_boxes.jpeg" },
  { title: "Client Consultation", category: "Company", url: "/images/gallery_9.jpeg" },
];
