import { flushSync } from "react-dom";

// Turns a project card into the top of its case study and back, using the
// browser's View Transitions. Both are a `.blend` box with an image and a text.
const names = ["project", "project-cover", "project-text"];
let named = [];
let current = null;

const label = (box) => {
  named.forEach((element) => (element.style.viewTransitionName = ""));
  named = box ? [box, ...box.children] : [];
  named.forEach((element, i) => (element.style.viewTransitionName = names[i]));
};

export const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const canMorph = () =>
  "startViewTransition" in document && !reducedMotion();

// `from` is the box on screen now and `to` returns the one that replaces it
// once `update` has run. If either is missing, everything just cross-fades.
export function morph(from, update, to) {
  label(from);
  const transition = document.startViewTransition(() => {
    label(null);
    flushSync(update);
    label(from && to());
  });
  current = transition;
  transition.ready.catch(() => {}); // Skipped by a newer one
  transition.finished.finally(() => {
    if (current === transition) label(null);
  });
}
