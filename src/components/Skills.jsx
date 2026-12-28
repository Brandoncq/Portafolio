import Title from "./Title";

const capabilities = [
  {
    title: "Backend and data",
    description:
      "APIs, data models and business logic designed to stay clear as the product grows.",
    tools: ["Node.js", "Laravel", "PostgreSQL", "Redis"],
  },
  {
    title: "Real-time systems",
    description:
      "Live updates, geolocation and high-concurrency flows that hold up under real usage.",
    tools: ["WebSockets", "Redis", "Leaflet"],
  },
  {
    title: "Product interfaces",
    description:
      "Web and mobile experiences built for speed, clarity and everyday use.",
    tools: ["React", "Next.js", "React Native", "Flutter"],
  },
  {
    title: "Cloud and delivery",
    description:
      "Deployment and operations with a focus on stability, observability and uptime.",
    tools: ["AWS", "Docker", "Linux", "Nginx"],
  },
  {
    title: "Integrations",
    description:
      "Payments, maps, authentication and third-party services connected to your product.",
    tools: ["REST APIs", "OAuth 2.0", "PayPal", "Mapbox"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-ink py-20 text-white md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Title>What I bring to a project</Title>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#b4c3d4]">
              I start with the problem, then choose the tools that keep the
              system simple, fast and maintainable. I take ownership from start
              to finish.
            </p>
          </div>
        </div>

        <dl className="divide-y divide-white/15 lg:col-span-7 lg:col-start-6">
          {capabilities.map(({ title, description, tools }) => (
            <div key={title} className="py-6 first:pt-0 last:pb-0">
              <dt className="text-xl font-semibold">{title}</dt>
              <dd className="mt-2 leading-relaxed text-[#b4c3d4]">
                {description}
              </dd>
              <dd className="mt-3 text-[15px] font-medium text-white">
                {tools.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
