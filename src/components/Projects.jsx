import { useRef, useState } from "react";
import CaseStudy from "./Projects/CaseStudy";
import Icon from "./Icon";
import { projects } from "../data/projects";
import { canMorph, morph } from "../morph";
import Title from "./Title";

// Place of each project in the mosaic, in the order of src/data/projects.js.
// Tablets get two columns, desktops twelve columns with rows of equal height.
const layout = [
  "md:col-span-2 lg:col-span-7 lg:row-span-3",
  "lg:col-span-5 lg:row-span-2",
  "lg:col-span-5 lg:row-span-3",
  "lg:col-span-7 lg:row-span-2",
  "lg:col-span-12 lg:row-span-2",
];

function ProjectCard({ project, className, wide, onOpen }) {
  return (
    <article
      className={`blend group relative flex flex-col overflow-hidden text-white md:h-[580px] lg:h-auto ${
        wide ? "blend-wide lg:justify-center" : ""
      } ${className}`}
      style={{ "--color": project.color, "--tone": project.tone }}
    >
      <img
        src={project.cover}
        alt={project.coverAlt}
        width="800"
        height="600"
        loading="lazy"
        style={{ objectPosition: project.focus }}
        className={`aspect-[4/3] w-full object-cover md:-mb-6 md:aspect-auto md:h-0 md:flex-1 ${
          wide ? "lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:h-full lg:w-[68%]" : ""
        }`}
      />

      <div
        className={`z-[1] flex flex-col items-start p-6 pt-2 sm:p-8 sm:pt-2 ${
          wide ? "lg:w-[42%]" : ""
        }`}
      >
        <p className="text-sm text-white/80">{project.client}</p>
        <h3 className="mt-2 text-balance text-3xl font-semibold tracking-tight">
          {/* The button stretches over the card, so any click opens it */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="text-left outline-none after:absolute after:inset-0 after:z-10 focus-visible:after:outline focus-visible:after:outline-4 focus-visible:after:-outline-offset-4 focus-visible:after:outline-white"
          >
            {project.name}
          </button>
        </h3>
        <p className="mt-3 max-w-md text-lg leading-snug text-white/90">
          {project.description}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/80">
          {project.tech.join(", ")}
        </p>
        <span
          aria-hidden="true"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-white px-4 font-semibold text-ink transition-colors duration-150 group-hover:bg-raised"
        >
          View case study
          <Icon name="arrowRight" />
        </span>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const grid = useRef(null);

  const open = (i) => {
    if (!canMorph()) return setSelected(i);
    morph(
      grid.current.children[i],
      () => setSelected(i),
      () => document.querySelector("dialog .blend"),
    );
  };

  // The photo goes back to its card when both ends are on screen
  const close = (box) => {
    if (!canMorph()) return setSelected(null);
    const card = grid.current.children[selected];
    const { top, bottom } = card.getBoundingClientRect();
    const visible = bottom > 120 && top < window.innerHeight - 120;
    morph(
      visible ? box : null,
      () => setSelected(null),
      () => card,
    );
  };

  return (
    <section id="projects" className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Title>Projects</Title>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-soft">
          Client work, university research and things I built on my own
        </p>

        <div
          ref={grid}
          className="mt-12 grid gap-4 md:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-12"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.name}
              project={project}
              className={layout[i] ?? "lg:col-span-6 lg:row-span-2"}
              wide={i === 4}
              onOpen={() => open(i)}
            />
          ))}
        </div>
      </div>

      {selected !== null && (
        <CaseStudy
          index={selected}
          onSelect={setSelected}
          onClose={close}
        />
      )}
    </section>
  );
}
