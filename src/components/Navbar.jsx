import { useEffect, useState } from "react";
import Icon from "./Icon";

const links = [
  { id: "about-experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // A section is active while it crosses the middle of the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    document
      .querySelectorAll("main > section[id]")
      .forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-page">
      <nav
        aria-label="Main"
        className="container-page flex h-16 items-center justify-between"
      >
        <a href="#top" translate="no" className="text-lg font-bold">
          Davis Ccoica
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`py-2 text-[15px] font-medium transition-colors duration-150 hover:text-ink ${
                active === id ? "text-ink" : "text-muted"
              }`}
            >
              {label}
            </a>
          ))}
          <a href="#contact" className="btn-primary !h-9 !px-4 !text-[15px]">
            Contact
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-3 grid h-11 w-11 place-items-center rounded-lg md:hidden"
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="container-page border-t border-line pb-4 pt-2 md:hidden"
        >
          {[...links, { id: "contact", label: "Contact" }].map(
            ({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="flex h-12 items-center text-lg font-medium"
              >
                {label}
              </a>
            ),
          )}
        </div>
      )}
    </header>
  );
}
