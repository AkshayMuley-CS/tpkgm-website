// src/lib/siteContent.ts
// This file acts as the centralized content configuration for the application.

export const siteContent = {
  home: {
    hero: {
      slides: [
        "/images/hero/hero1.jpg",
        "/images/hero/hero2.jpg",
        "/images/hero/hero3.jpg"
      ],
      heading: "Premium Cotton Ginning & Pressing Factory",
      subheading: "Processing the finest quality cotton in Manwath, Maharashtra, continuing a legacy of excellence and modern industrial standards.",
    },
    services: [
      {
        title: "Cotton Ginning",
        description: "Advanced ginning technology to separate cotton fibers from their seeds efficiently while maintaining fiber length and strength.",
      },
      {
        title: "Cotton Pressing & Baling",
        description: "High-density pressing into standardized bales for optimal storage, protection, and transportation.",
      },
      {
        title: "Procurement & Bulk Supply",
        description: "Reliable sourcing and supply of premium cotton to textile industries with timely delivery.",
      },
    ],
  },
  about: {
    image: "/images/about/about.jpg",
    generations: {
      gen1: {
        title: "Generation 1: Establishment",
        text: "Founded on strong principles, the facility started with conventional ginning methods. The focus was on building trust with local farmers and delivering honest quality.",
      },
      gen2: {
        title: "Generation 2: Expansion",
        text: "The second generation scaled operations significantly. Capacities were increased, stronger supply chains were established, and standard pressing services were integrated to cater to growing textile demands.",
      },
      gen3: {
        title: "Generation 3: Modernization",
        text: "Today, the facility operates with state-of-the-art machinery, automated processes, and stringent quality control. Emphasizing efficiency and global standards while maintaining the generations-old legacy of trust.",
      },
    }
  },
  servicesPage: {
    ginning: {
      description: "Using advanced machinery, we separate cotton fibers from their seeds efficiently. Our ginning process is meticulously calibrated to preserve the natural length, strength, and integrity of the cotton fibers, ensuring a premium output suitable for high-grade textiles.",
      image: "/images/services/ginning.jpg",
    },
    pressing: {
      description: "Our high-density pressing infrastructure compresses the ginned cotton into standardized, uniform bales. This ensures optimal storage efficiency, robust protection against contamination, and streamlined logistics for both domestic and international transportation.",
      image: "/images/services/pressing.jpg",
    },
    procurement: {
      description: "Leveraging deep roots in the cotton belt of Maharashtra, we facilitate reliable procurement directly from farmers. We ensure a steady supply of premium bales to spinning mills and the textile industry, standing as a dependable link in your supply chain.",
      image: "/images/services/procurement.jpg",
    },
  },
  infrastructure: {
    gallery: {
      factoryExterior: "/images/infrastructure/factoryExterior.jpg",
      machinery1: "/images/infrastructure/machinery1.jpg",
      machinery2: "/images/infrastructure/machinery2.jpg",
      storageArea: "/images/infrastructure/storageArea.jpg",
    },
  },
  products: [
    {
      name: "Cotton",
      description: "Premium quality ginned and pressed cotton bales.",
      image: "/images/products/cotton.jpg"
    },
    {
      name: "Oil Seeds",
      description: "High-grade oil seeds sourced directly from farmers.",
      image: "/images/products/oilseeds.jpg"
    },
    {
      name: "Pulses",
      description: "Nutrient-rich pulses processed with care.",
      image: "/images/products/pulses.jpg"
    },
    {
      name: "Soyabean",
      description: "Quality soyabean for various industrial and food uses.",
      image: "/images/products/soyabean.jpg"
    }
  ],
  contact: {
    phone: "+91 9423141487",
    emails: ["tpkagrotech@gmail.com", "contact@tpkagrotech.in"],
    address: "TP KATRUWAR AGROTECH\nGut No. 335 Zari Manoli Road,\nManwath, Dist. Parbhani,\nMaharashtra, India"
  }
};

