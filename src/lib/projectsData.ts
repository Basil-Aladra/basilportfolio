export const projectsData = [
  {
    id: "ecommerce-suite",
    title: "E-Commerce Suite",
    shortDesc:
      "A complete e-commerce ecosystem with inventory management, real-time analytics, and a seamless checkout experience built for scale.",
    category: "Fullstack",
    year: "2024",
    role: "Lead Designer & Developer",
    timeline: "12 Weeks",
    tags: ["Next.js", "Stripe", "Prisma", "Tailwind"],
    mainImage: "/projects/ecommerce/p1p1.png",
    gallery: [
      "/projects/ecommerce/p1p1.png",
      "/projects/ecommerce/p1p2.png",
      "/projects/ecommerce/p1p3.png",
      "/projects/ecommerce/p1p4.png",
      "/projects/ecommerce/p1p5.png",
      "/projects/ecommerce/p2p1.png",
      "/projects/ecommerce/p2p2.png",
      "/projects/ecommerce/p2p3.png",
      "/projects/ecommerce/p2p4.png",
    ],
    challenge:
      "Building a premium e-commerce platform that could handle high traffic during flash sales while providing a buttery-smooth user experience. The checkout flow needed to be fast, secure, and visually engaging to reduce cart abandonment.",
    solution:
      "Leveraged Next.js for server-side rendering and static generation, combined with Stripe for payments and Prisma for the database layer. Implemented optimistic UI updates and skeleton loading states throughout, resulting in a checkout flow that feels instant even under heavy load.",
    results: [
      { value: 25, suffix: "%", label: "Higher Conversion" },
      { value: 60, suffix: "%", label: "Less Abandonment" },
      { value: 2, suffix: "s", label: "Avg. Load Time" },
    ],
    featured: true,
  },
  {
    id: "freelancer-portal",
    title: "Freelancer Portal",
    shortDesc:
      "A modern freelancer management platform with project tracking, invoicing, and client collaboration tools.",
    category: "Web Application",
    year: "2024",
    role: "UI/UX Designer & Frontend Developer",
    timeline: "8 Weeks",
    tags: ["React", "Node.js", "MongoDB", "Tailwind"],
    mainImage: "/projects/freelancer/f1.png",
    gallery: [
      "/projects/freelancer/f1.png",
      "/projects/freelancer/f2.png",
      "/projects/freelancer/f3.png",
      "/projects/freelancer/f4.png",
    ],
    challenge:
      "Designing a freelancer dashboard that could clearly display complex project data, finances, and client communications in a single unified interface without overwhelming the user.",
    solution:
      "Created a modular dashboard architecture with collapsible widgets and customizable layouts. Implemented real-time notifications with Socket.io and built a smart invoicing system that auto-generates PDFs.",
    results: [
      { value: 40, suffix: "%", label: "Faster Invoicing" },
      { value: 98, suffix: "%", label: "User Satisfaction" },
      { value: 3, suffix: "x", label: "Productivity Gain" },
    ],
    featured: false,
  },
  {
    id: "mobile-app",
    title: "Mobile App Design",
    shortDesc:
      "A sleek mobile-first UI/UX design for a wellness and fitness tracking application.",
    category: "UI/UX Design",
    year: "2023",
    role: "Lead UI Designer",
    timeline: "4 Weeks",
    tags: ["Figma", "Prototyping", "Design System"],
    mainImage: "/projects/mobileapp/m1.png",
    gallery: [
      "/projects/mobileapp/m1.png",
    ],
    challenge:
      "Creating a health-tracking app that feels motivating and personal, not clinical. The interface needed to present biometric data in a way that encourages daily engagement without causing data fatigue.",
    solution:
      "Designed a card-based UI with progressive disclosure—users see motivational summaries first, then drill into detailed metrics. Used warm gradients and playful micro-animations to make the health data feel approachable.",
    results: [
      { value: 35, suffix: "%", label: "More Engagement" },
      { value: 12, suffix: "s", label: "Avg. Session" },
      { value: 4, suffix: "x", label: "Daily Opens" },
    ],
    featured: false,
  },
  {
    id: "nfc-system",
    title: "NFC Attendance System",
    shortDesc:
      "An automated attendance tracking system using NFC technology with a real-time admin dashboard.",
    category: "IoT / Fullstack",
    year: "2023",
    role: "Fullstack Developer",
    timeline: "6 Weeks",
    tags: ["Laravel", "NFC", "MySQL", "Bootstrap"],
    mainImage: "/projects/nfcproject/n1.png",
    gallery: [
      "/projects/nfcproject/n1.png",
      "/projects/nfcproject/n2.png",
    ],
    challenge:
      "Building a reliable NFC-based attendance system for a university that needed to handle hundreds of concurrent check-ins during peak hours while maintaining an accurate real-time dashboard for administrators.",
    solution:
      "Developed a Laravel backend with optimized queue workers for processing NFC tag reads in bulk. Built a responsive admin panel with real-time WebSocket updates and automated report generation, improving operational efficiency by 70%.",
    results: [
      { value: 70, suffix: "%", label: "More Efficient" },
      { value: 95, suffix: "+", label: "Accuracy Rate" },
      { value: 500, suffix: "+", label: "Daily Check-ins" },
    ],
    featured: false,
  },
];
