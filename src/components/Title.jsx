import { useEffect, useRef } from "react";

// Section title that rises line by line the first time it is seen.
// The movement is in index.css (.title).
export default function Title({ children }) {
  const title = useRef(null);

  useEffect(() => {
    const element = title.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Words that share a height share a line
        const tops = [];
        [...element.children].forEach((word) => {
          if (!tops.includes(word.offsetTop)) tops.push(word.offsetTop);
          word.style.setProperty("--line", tops.indexOf(word.offsetTop));
        });
        element.dataset.shown = "";
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <h2 ref={title} className="section-title title">
      {children.split(" ").flatMap((word, i) => [
        i > 0 && " ",
        <span key={i}>
          <span>{word}</span>
        </span>,
      ])}
    </h2>
  );
}
