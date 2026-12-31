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
    description: "Tourism guide to Tacna with live maps and walking routes",
    details:
      "A Next.js admin panel and a React Native app share one API and one database. The app draws a walking route from the visitor to any place and keeps favorites on the phone. Uploaded photos are converted to WebP and cached, so they load faster on mobile data.",
    impact:
      "27 tourist sites mapped, each with its own 360° video. The Android app is on Google Play with 100+ downloads.",
    tech: ["Next.js", "React Native", "MySQL", "Mapbox", "SQLite", "Nginx"],
    cover: "tamatacna.webp",
    focus: "50% 17%",
    coverAlt:
      "Illustration of the Parabolic Arch and other landmarks of Tacna",
    // A phone app, so it shows three phones instead of a desktop and a phone
    phones: [
      { src: "tamatacna_list.webp", alt: "list of tourist sites" },
      { src: "tamatacna_place.webp", alt: "page of the Cathedral of Tacna" },
      { src: "tamatacna_mobile.webp", alt: "walking route on the map" },
    ],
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
    description: "Field surveys that can only be sent from the right place",
    details:
      "I built most of this platform as part of a team. Surveyors answer from their phones while supervisors follow them on a live map. The hardest part was the weak signal in the areas where they worked, so each survey is saved on the phone and sent when the connection comes back.",
    impact:
      "A survey cannot be sent from more than 20\u00a0m away from its assigned point, so answers filled in from somewhere else are blocked.",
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
    description: "Field reports that go out only after approval",
    details:
      "Reporters send what they see from their phones, with photos, links and, for protests and roadblocks, their GPS location. An admin approves or rejects each report and picks who receives it. Those people get a text message and an email, read the report and leave their comments.",
    impact:
      "Readers only see reports that were approved and assigned to them. Every text message is logged as sent or failed, and any report can be downloaded as Word or PDF.",
    tech: ["Laravel", "MySQL", "Twilio", "Tailwind CSS"],
    cover: "news.webp",
    focus: "50% 65%",
    coverAlt:
      "Printing press with freshly printed newspapers and an approval seal",
    desktop: "news_dashboard.webp",
    mobile: "news_mobile.webp",
  },
  {
    name: "Restaurant Waitlist",
    color: "#6b4519",
    tone: "#a06c2c",
    client: "Technical challenge",
    description: "Diners follow their place in line live",
    details:
      "Diners join from their phones and see their place in line change live over WebSockets. The host reorders the line, calls the next party and sees who is on the way. Each position is calculated from the line instead of stored, so the two never disagree.",
    impact:
      "The whole flow works, from joining the line to the daily report. The demo adds a floor plan, waits estimated from when tables free up, and an automatic host. It runs in your browser with a simulated server.",
    tech: ["React", "TypeScript", "FastAPI", "WebSockets", "SQLite", "Docker"],
    cover: "waitlist.webp",
    focus: "50% 45%",
    coverAlt:
      "Restaurant table set for two with a number card, behind a velvet rope",
    desktop: "waitlist_desktop.webp",
    mobile: "waitlist_mobile.webp",
    link: { label: "Try the demo", href: "https://brandoncq.github.io/Waitlist/" },
  },
  {
    name: "SumaiMail",
    color: "#1f3766",
    tone: "#3a5f9c",
    client: "Personal project",
    description: "Gmail client that finds emails when you ask in plain words",
    details:
      "You ask for an email the way you would ask a person, and a language model turns the question into filters. If it fails, the search falls back to comparing meaning. New emails are sorted by how close they are to examples you choose, and slow AI work runs in background queues so the inbox stays usable.",
    impact:
      "The AI models run locally, so searching and sorting do not depend on a paid AI service.",
    tech: ["React", "FastAPI", "PostgreSQL", "pgvector", "Redis", "Ollama", "Docker"],
    cover: "sumaimail.webp",
    focus: "60% 45%",
    coverAlt:
      "Blue filing cabinet with an open drawer and one envelope standing out",
    desktop: "sumaimail_desktop.webp",
    mobile: "sumaimail_mobile.webp",
  },
];
