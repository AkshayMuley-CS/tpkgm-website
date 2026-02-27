// src/lib/siteContent.ts
// This file acts as the centralized content configuration for the application.
// Admins can use the enhanced dashboard to output updated structures and manually paste them here,
// maintaining a strict zero-database, Vercel-compatible architecture.

export const siteContent = {
  home: {
    hero: {
      slides: [
        "https://res.cloudinary.com/du0ogiajz/image/upload/v1772169427/gtqykaccjhbgvlomqjsv.jpg",
        "https://res.cloudinary.com/du0ogiajz/image/upload/v1772169633/le8c54hze4uav0gn7h5b.jpg",
        "https://res.cloudinary.com/du0ogiajz/image/upload/v1772169427/gtqykaccjhbgvlomqjsv.jpg"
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
      image: "https://images.unsplash.com/photo-1580975878411-dc587a6e1189?auto=format&fit=crop&q=80&w=800",
    },
    pressing: {
      description: "Our high-density pressing infrastructure compresses the ginned cotton into standardized, uniform bales. This ensures optimal storage efficiency, robust protection against contamination, and streamlined logistics for both domestic and international transportation.",
      image: "https://images.unsplash.com/photo-1506509890850-7171e5138f29?auto=format&fit=crop&q=80&w=800",
    },
    procurement: {
      description: "Leveraging deep roots in the cotton belt of Maharashtra, we facilitate reliable procurement directly from farmers. We ensure a steady supply of premium bales to spinning mills and the textile industry, standing as a dependable link in your supply chain.",
      image: "https://images.unsplash.com/photo-1620023472093-6c8ea31535eb?auto=format&fit=crop&q=80&w=800",
    },
  },
  infrastructure: {
    gallery: {
      factoryExterior: "https://images.unsplash.com/photo-1542456384-0dc069e222cc?auto=format&fit=crop&q=80&w=800",
      machinery1: "https://images.unsplash.com/photo-1580975878411-dc587a6e1189?auto=format&fit=crop&q=80&w=800",
      machinery2: "https://images.unsplash.com/photo-1506509890850-7171e5138f29?auto=format&fit=crop&q=80&w=800",
      storageArea: "https://images.unsplash.com/photo-1620023472093-6c8ea31535eb?auto=format&fit=crop&q=80&w=800",
    },
  },
};
