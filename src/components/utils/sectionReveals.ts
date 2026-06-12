import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { prefersReducedMotion } from "./motion";

gsap.registerPlugin(ScrollTrigger, SplitText);

// .about-me .title is intentionally absent: setSplitText() already gives
// every .title element a char-level reveal; double-splitting one node breaks
// on ScrollTrigger refresh re-splits.
const SELECTORS = [
  ".career-container > h2",
  ".work-container > h2",
  ".contact-container > h3",
];

export function initSectionReveals() {
  if (prefersReducedMotion()) return;
  SELECTORS.forEach((selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    const split = new SplitText(el, { type: "words" });
    gsap.from(split.words, {
      y: 36,
      opacity: 0,
      stagger: 0.05,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 82%", once: true },
    });
  });
}
