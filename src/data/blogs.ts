export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  tag: string;
  readTime: string;
  date: string;
  content: string[];
}

export const blogs: BlogPost[] = [
  {
    id: "cas-numbers-explained",
    title: "CAS Numbers Explained: Why Chemists Search by Number, Not Name",
    excerpt:
      "A chemical can have a dozen trade names but only one CAS Registry Number. Here's why that matters when you're sourcing reagents.",
    tag: "Procurement",
    readTime: "4 min read",
    date: "May 2026",
    content: [
      "Walk into any lab and ask for 'caustic soda', 'lye', or 'sodium hydroxide' and you might get three different bottles — or the same one. CAS numbers exist to remove that ambiguity. Every registered substance gets a unique identifier, like 1310-73-2, regardless of what it's labelled or which language the packaging is in.",
      "That's why our catalog search defaults to CAS number first. When you're ordering for a regulated process, searching by name risks pulling the wrong grade or a regional synonym. Searching by CAS number guarantees you land on the exact compound, every time.",
      "If you only remember one number for your most-ordered reagent, it'll save you a phone call.",
    ],
  },
  {
    id: "batch-expiry-traceability",
    title: "Batch Numbers & Expiry Dates: Why Reagent Traceability Matters",
    excerpt:
      "Reagents degrade. Some lose potency quietly, others fail visibly. Batch-level traceability is what keeps your results defensible.",
    tag: "Quality",
    readTime: "5 min read",
    date: "April 2026",
    content: [
      "Unlike most retail goods, a reagent past its expiry date doesn't just sit on a shelf unused — it can silently skew a titration, a culture, or an assay. That's why every pack we dispatch carries a batch number and an expiry date, both visible on the product listing before you order.",
      "If a result ever needs to be questioned — an audit, a recall, an unexpected reading — batch traceability lets you trace the exact lot back to its manufacturing and storage history within minutes, not days.",
      "Our advice to clients: log the batch number against the experiment, not just the product name. It's the cheapest insurance a lab can buy.",
    ],
  },
  {
    id: "choosing-pack-size",
    title: "Choosing the Right Pack Size: From 500ml Bottles to 25L Carboys",
    excerpt:
      "Buying the biggest pack isn't always the cheapest option once you account for shelf life, storage, and spoilage.",
    tag: "Buying Guide",
    readTime: "3 min read",
    date: "March 2026",
    content: [
      "It's tempting to order a 25L carboy because the per-litre price looks better on paper. But for reagents with a shorter shelf life, or for labs without dedicated bulk storage, smaller 500ml-2.5L packs often work out cheaper once you factor in what gets discarded unused.",
      "A simple rule: match the pack size to your monthly consumption, not your annual one, unless the product is shelf-stable and you have proper storage. We list pack sizes per product specifically so you can compare against your own usage pattern before ordering.",
    ],
  },
  {
    id: "ar-vs-lr-vs-hplc",
    title: "AR vs LR vs HPLC Grade: Picking the Right Reagent Grade",
    excerpt:
      "Paying for HPLC grade when LR grade would do is money down the drain. Here's how to tell which grade your process actually needs.",
    tag: "Technical",
    readTime: "4 min read",
    date: "February 2026",
    content: [
      "AR (Analytical Reagent) grade is built for accuracy-critical analytical work. LR (Laboratory Reagent) grade is for general lab use where trace impurities won't affect the outcome. HPLC grade is purified specifically to avoid interfering with chromatography detectors.",
      "Using a higher grade than necessary isn't 'extra safe' — it's an unnecessary cost. Using a lower grade than necessary risks contaminating your results. Our product pages list the grade alongside the CAS number so procurement and lab teams can agree on the right spec before the order goes out.",
    ],
  },
  {
    id: "cold-chain-storage",
    title: "Cold Chain & Storage Best Practices for Sensitive Reagents",
    excerpt:
      "Some reagents are only as good as the truck that delivered them. A short look at what proper cold chain handling actually involves.",
    tag: "Logistics",
    readTime: "3 min read",
    date: "January 2026",
    content: [
      "Temperature-sensitive reagents start degrading the moment they leave controlled storage. Our dispatch process is built around minimising that window — insulated packaging, route-planned delivery, and receiving confirmation so a consignment is never left unattended on a loading dock.",
      "On your end: have a staff member ready to receive and store temperature-sensitive shipments immediately on arrival, especially for biological buffers and certain indicator solutions.",
    ],
  },
  {
    id: "bulk-procurement-guide",
    title: "A Buyer's Guide to Bulk Procurement for Laboratories",
    excerpt:
      "Annual contracts can cut your per-unit cost significantly — if you forecast consumption correctly. Here's how to start.",
    tag: "Procurement",
    readTime: "5 min read",
    date: "December 2025",
    content: [
      "Bulk procurement works best when it's based on actual historical consumption, not guesswork. Before requesting a quote, pull the last 6-12 months of usage for your top reagents by volume — that data alone gets you a meaningfully better quote than a generic request.",
      "Our bulk order desk works on tiered pricing, and for repeat clients, an outstanding ledger so you're not reconciling invoices line by line every month. It's a conversation, not a one-way price list — negotiate the terms that suit your lab's actual ordering rhythm.",
    ],
  },
];
