import { experience } from "../data/experience";
import Title from "./Title";

export default function About() {
  return (
    <section
      id="about-experience"
      className="border-t border-line bg-card py-20 md:py-28"
    >
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Title>Experience</Title>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-soft lg:max-w-xs">
              I build and maintain systems that are already in production:
              backend services, real-time applications and platforms with many
              users at once. I care most about performance, stability and
              architecture that can grow.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {experience.map((job) => (
            <li
              key={job.company}
              className="group relative pb-12 pl-10 last:pb-0"
            >
              {/* Route line and map pin */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-[9px] top-2 w-px bg-line group-last:hidden"
              />
              <svg
                viewBox="0 0 20 26"
                aria-hidden="true"
                className="absolute left-0 top-0.5 h-[26px] w-5 text-pin"
              >
                <path
                  d="M10 0a10 10 0 0 0-10 10c0 7 10 16 10 16s10-9 10-16A10 10 0 0 0 10 0Z"
                  fill="currentColor"
                />
                <circle cx="10" cy="10" r="3.5" fill="#fff" />
              </svg>

              <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold">{job.company}</h3>
                <p className="shrink-0 text-sm tabular-nums text-muted">
                  {job.period}
                </p>
              </div>
              <p className="mt-1 font-medium text-soft">{job.role}</p>
              <p className="mt-4 leading-relaxed text-soft">{job.summary}</p>
              <p className="mt-4 text-sm text-muted">{job.tech.join(", ")}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
