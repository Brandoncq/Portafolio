import { useEffect, useLayoutEffect, useRef } from "react";
import Icon from "../Icon";
import { projects } from "../../data/projects";
import { canMorph, reducedMotion } from "../../morph";

const iconButton =
  "grid h-11 w-11 place-items-center rounded-lg border border-line bg-card transition-colors duration-150 hover:bg-raised";

const tile = "bg-card p-6 xl:px-8";

// Same frame for the browser and the phone
const frame =
  "bg-[#e3e7ec] p-1 shadow-device ring-1 ring-ink/15 lg:p-1.5";

function Phone({ src, alt, focus = "left top", className }) {
  return (
    <div
      className={`${frame} shrink-0 rounded-3xl sm:rounded-2xl lg:rounded-3xl ${className}`}
    >
      <div
        aria-hidden="true"
        className="flex h-4 items-center justify-center pb-1 sm:h-3 lg:h-4"
      >
        <span className="h-1 w-1/5 rounded-full bg-[#a3adb9]" />
      </div>
      <img
        key={src}
        src={src}
        alt={alt}
        style={{ objectPosition: focus }}
        className="block aspect-[9/19.5] w-full rounded-[18px] object-cover sm:rounded-[10px] lg:rounded-[18px]"
      />
    </div>
  );
}

// Keyframes that bring the content in from one side (1 right, -1 left)
const slide = (side) => [
  { opacity: 0, transform: `translateX(${side * 48}px)` },
  { opacity: 1, transform: "none" },
];

export default function CaseStudy({ index, onSelect, onClose }) {
  const dialog = useRef(null);
  const content = useRef(null);
  const grid = useRef(null);
  const move = useRef(null);
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  // Slides the current project out, then the effect below slides the new one in
  // from the side the arrow points to. Presses made meanwhile add up.
  const go = (step) => {
    const from = move.current ? move.current.target : index;
    const target = (from + step + projects.length) % projects.length;
    if (move.current) {
      Object.assign(move.current, { target, step });
      return;
    }
    const exit = grid.current.animate(slide(-step).reverse(), {
      duration: reducedMotion() ? 0 : 150,
      easing: "ease-in",
      fill: "forwards",
    });
    move.current = { target, step, exit };
    exit.finished.then(() => {
      if (!dialog.current || "closing" in dialog.current.dataset) return;
      if (move.current.target === index) enter();
      else onSelect(move.current.target);
    });
  };

  const enter = () => {
    content.current.scrollTop = 0;
    if (!move.current) return;
    const { step, exit } = move.current;
    move.current = null;
    exit.cancel();
    grid.current.animate(slide(step), {
      duration: reducedMotion() ? 0 : 350,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
  };

  useLayoutEffect(enter, [index]);

  // Loads the neighbours ahead, so they do not slide in empty
  useEffect(() => {
    [index + 1, index - 1 + projects.length].forEach((i) => {
      const { cover, desktop, mobile, phones } = projects[i % projects.length];
      const screens = phones ? phones.map(({ src }) => src) : [desktop, mobile];
      [cover, ...screens].forEach((src) => (new Image().src = src));
    });
  }, [index]);

  // Hands over the top of the case study, so it can turn back into its card.
  // Browsers without View Transitions play the animation in index.css first.
  const close = () => {
    const element = dialog.current;
    if ("closing" in element.dataset) return;
    element.dataset.closing = "";
    if (canMorph()) {
      onClose(content.current.scrollTop < 40 ? grid.current.children[0] : null);
      return;
    }
    Promise.allSettled(element.getAnimations().map((a) => a.finished)).then(
      () => onClose(null),
    );
  };

  // The native dialog handles the focus trap, Escape and returning focus.
  // A layout effect closes it before React removes it, so focus can go back.
  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="case-study-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === dialog.current && close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="m-auto h-dvh max-h-none w-full max-w-none overflow-hidden bg-page p-0 text-ink sm:h-[95dvh] sm:w-[96vw] sm:max-w-[1520px]"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 sm:px-8">
          <p className="text-sm tabular-nums text-muted">
            Project {index + 1} of {projects.length}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project"
              className={iconButton}
            >
              <Icon name="arrowLeft" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project"
              className={iconButton}
            >
              <Icon name="arrowRight" />
            </button>
            <button
              type="button"
              onClick={close}
              aria-label="Close case study"
              className={iconButton}
            >
              <Icon name="close" />
            </button>
          </div>
        </div>

        <div
          ref={content}
          className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain bg-raised"
        >
          <div
            ref={grid}
            className="grid gap-3 p-3 sm:gap-4 sm:p-4 lg:grid-cols-12"
          >
            <div
              className="blend blend-wide relative overflow-hidden text-white lg:col-span-8 lg:row-span-3 lg:flex lg:min-h-[300px] xl:min-h-[clamp(340px,54dvh,560px)] lg:items-center"
              style={{ "--color": project.color, "--tone": project.tone }}
            >
              <img
                key={project.cover}
                src={project.cover}
                alt=""
                style={{ objectPosition: project.focus }}
                className="aspect-[16/9] w-full object-cover lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:w-[66%]"
              />
              <div className="relative px-5 pb-8 pt-2 sm:px-8 lg:w-[54%] lg:py-8 xl:pl-12">
                <p className="text-white/80">{project.client}</p>
                <h2
                  id="case-study-title"
                  className="mt-1 text-balance text-3xl font-semibold tracking-tight sm:text-4xl xl:text-5xl"
                >
                  {project.name}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/90 xl:text-xl">
                  {project.description}
                </p>
                {project.link && (
                  <a
                    href={project.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn mt-6 bg-white text-ink hover:bg-raised focus-visible:outline-white"
                  >
                    {project.link.label}
                    <Icon name="arrowUpRight" />
                  </a>
                )}
              </div>
            </div>

            <div className={`${tile} lg:col-span-4`}>
              <h3 className="font-semibold">What I built</h3>
              <p className="mt-2 leading-relaxed text-soft">
                {project.details}
              </p>
            </div>

            <div className={`${tile} lg:col-span-4`}>
              <h3 className="font-semibold">Result</h3>
              <p className="mt-2 leading-relaxed text-soft">{project.impact}</p>
            </div>

            <div
              className={`${tile} lg:col-span-4`}
            >
              <h3 className="font-semibold">Technology</h3>
              <p className="mt-2 leading-relaxed text-soft">
                {project.tech.join(", ")}
              </p>
              {!project.link && (
                <p className="mt-4 text-sm text-muted">
                  {project.note ?? "Private project, no public link"}
                </p>
              )}
            </div>

            {/* All screenshots share one tile and sit inside a device, so they
                read as screens and not as more cards of the grid */}
            <div
              className="min-w-0 p-4 sm:p-8 lg:col-span-12 xl:p-12"
              style={{
                backgroundColor: `color-mix(in srgb, ${project.tone} 24%, white)`,
              }}
            >
              {project.phones ? (
                // Side by side; on a phone the row scrolls sideways
                <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[20%] pb-8 pt-2 sm:mx-auto sm:max-w-[900px] sm:justify-between sm:gap-8 sm:overflow-visible sm:p-0">
                  {project.phones.map(({ src, alt }) => (
                    <Phone
                      key={src}
                      src={src}
                      alt={`${project.name}, ${alt}`}
                      className="w-[54vw] snap-center sm:w-auto sm:flex-1 sm:shrink"
                    />
                  ))}
                </div>
              ) : (
              <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-6 sm:flex-row sm:items-end sm:gap-0">
                <div className={`${frame} w-full rounded-xl sm:w-[85%]`}>
                  <div
                    aria-hidden="true"
                    className="flex h-5 items-center gap-1.5 px-2 pb-1 sm:h-7 sm:px-3"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#a3adb9]" />
                    <span className="h-2 w-2 rounded-full bg-[#a3adb9]" />
                    <span className="h-2 w-2 rounded-full bg-[#a3adb9]" />
                  </div>
                  <img
                    key={project.desktop}
                    src={project.desktop}
                    alt={`${project.name} on desktop`}
                    className="block w-full rounded-lg"
                  />
                </div>
                <Phone
                  src={project.mobile}
                  alt={`${project.name} on mobile`}
                  focus={project.mobileFocus}
                  className="w-3/5 sm:-mb-4 sm:-ml-[5%] sm:w-[20%]"
                />
              </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              className="flex items-center justify-between gap-4 p-6 text-left text-white focus-visible:-outline-offset-4 focus-visible:outline-white lg:col-span-12"
              style={{
                backgroundImage: `linear-gradient(to right, ${next.color} 35%, ${next.tone})`,
              }}
            >
              <span>
                <span className="block text-sm text-white/80">
                  Next project
                </span>
                <span className="mt-1 block text-xl font-semibold leading-snug">
                  {next.name}
                </span>
              </span>
              <Icon name="arrowRight" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
