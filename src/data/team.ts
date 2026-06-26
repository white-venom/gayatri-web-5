export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const team: TeamMember[] = [
  {
    name: "Rakesh Sharma",
    role: "Managing Director",
    image: "/images/member_md.jpeg",
    bio: "Over 25 years of experience in chemical procurement and supply chain management.",
  },
  {
    name: "Dr. Anjali Desai",
    role: "Technical Lead",
    image: "/images/member_tech.jpeg",
    bio: "Ph.D. in Analytical Chemistry, ensuring quality control and client technical support.",
  },
  {
    name: "Vikram Singh",
    role: "Head of Logistics",
    image: "/images/member_logistics.jpeg",
    bio: "Specialist in hazardous materials transport and warehouse inventory management.",
  },
  {
    name: "Priya Patel",
    role: "Client Relations Manager",
    image: "/images/member_relations.jpeg",
    bio: "Dedicated to understanding and serving the unique needs of our B2B partners.",
  },
  {
    name: "Arun Kumar",
    role: "Procurement Specialist",
    image: "/images/member_procure.jpeg",
    bio: "Expert in sourcing rare and high-purity reagents from global markets.",
  },
  {
    name: "Meena Reddy",
    role: "Quality Assurance Officer",
    image: "/images/member_qa.jpeg",
    bio: "Maintains our ISO 9001:2015 standards across all incoming inventory batches.",
  },
];
