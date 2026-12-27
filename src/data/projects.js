// Screenshots live in /public. Never publish real names, ID numbers, phone
// numbers or emails in them: cover that data before adding the image.
// "color" sits behind white text, so keep it dark. The card blends from it
// into "tone", a lighter shade close to the edge of the cover image.
export const projects = [
  {
    name: "TamaTacna",
    color: "#4b2438",
    tone: "#74404f",
    client: "University research program",
    description: "Tourism platform with dynamic maps and route generation",
    details:
      "Developed a web and mobile tourism platform with interactive maps and dynamic route generation. Optimized how images and 360° content are delivered, along with backend performance, so it runs smoothly across devices.",
    impact:
      "Visitors get optimized multimedia content and efficient routes on both web and mobile.",
    tech: ["Next.js", "PostgreSQL", "Mapbox", "React Native"],
    cover: "tamatacna.webp",
    focus: "50% 17%",
    coverAlt:
      "Illustration of the Parabolic Arch and other landmarks of Tacna",
    desktop: "tamatacna_map.webp",
    mobile: "tamatacna_mobile.webp",
    mobileFocus: "center",
    link: {
      label: "View on Google Play",
      href: "https://play.google.com/store/apps/details?id=com.silverhunk.tamatacnaguia",
    },
  },
  {
    name: "Survey Management System",
    color: "#24495a",
    tone: "#3d6675",
    client: "DEC S.A.C.",
    description: "Real-time geolocation tracking with anti-fraud validation",
    details:
      "Built a field data collection platform with real-time geolocation tracking and map-based monitoring using Leaflet. Each submission is validated against a 20 m radius to confirm the surveyor was on site.",
    impact:
      "Location checks reduced fraudulent submissions and made the field data more reliable.",
    tech: ["Laravel", "MySQL", "Leaflet", "JavaScript"],
    cover: "survey.webp",
    focus: "50% 40%",
    coverAlt:
      "Relief map with a large location pin, its validation radius and a survey route",
    desktop: "survey_desktop.webp",
    mobile: "survey_mobile.webp",
  },
  {
    name: "News Management System",
    color: "#5e2822",
    tone: "#8e4534",
    client: "DEC S.A.C.",
    description: "Role-based editorial workflow for controlled publishing",
    details:
      "Designed and implemented a content management system with a structured approval workflow. Reporters, editors and admins each have their own access, so nothing is published without review.",
    impact:
      "Role-based validation and approvals reduced publishing errors and made the editorial process more efficient.",
    tech: ["Laravel", "Vite", "Tailwind CSS", "MySQL"],
    cover: "news.webp",
    focus: "50% 65%",
    coverAlt:
      "Printing press with freshly printed newspapers and an approval seal",
    desktop: "news_dashboard.webp",
    mobile: "news_mobile.webp",
  },
  {
    name: "CompuFenix",
    color: "#6b4519",
    tone: "#a06c2c",
    client: "Academic project",
    description: "Online computer store with PayPal payments",
    details:
      "Built a full-stack e-commerce platform with JWT authentication and PayPal integration, covering product management, cart and transaction handling.",
    impact:
      "A complete purchase flow, from catalog to payment, with authentication that protects user data.",
    tech: ["React", "Node.js", "Express", "MySQL", "JWT", "PayPal API"],
    cover: "compufenix.webp",
    focus: "50% 60%",
    coverAlt:
      "Laptop showing the CompuFenix store, surrounded by parcels",
    desktop: "ecommerce_desktop.webp",
    mobile: "ecommerce_mobile.webp",
    link: {
      label: "Visit the store",
      href: "https://ecomerce-five-lilac.vercel.app",
    },
  },
  {
    name: "SumaiMail",
    color: "#38265c",
    tone: "#553f80",
    client: "Personal project",
    description: "AI email classifier that sorts your inbox with an LLM",
    details:
      "Developed an email client that classifies messages using large language models. A FastAPI backend with Redis caching keeps response times low, and the application is containerized with Docker.",
    impact:
      "Messages arrive already categorized, and caching avoids repeating work on the model.",
    tech: ["React", "FastAPI", "Redis", "Docker", "LLMs"],
    cover: "sumaimail.webp",
    focus: "50% 100%",
    coverAlt:
      "Envelopes sorted into shelves with colored labels",
    desktop: "sumaimail_desktop.webp",
    mobile: "sumaimail_mobile.webp",
  },
];
