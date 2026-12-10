import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ProjectLinks, TechTags } from "./ProjectCard.jsx";

const heading = "text-lg font-bold text-latte-mauve dark:text-mocha-mauve";
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Keyframe that puts the window on top of the card it was opened from.
function fromCard(el, rect) {
  if (!rect) return { transform: "scale(0.6)", opacity: 0 };
  const box = el.getBoundingClientRect();
  const x = rect.left + rect.width / 2 - (box.left + box.width / 2);
  const y = rect.top + rect.height / 2 - (box.top + box.height / 2);
  return {
    transform: `translate(${x}px, ${y}px) scale(${rect.width / box.width}, ${rect.height / box.height})`,
    opacity: 0.3,
  };
}

export default function ProjectModal({ project, origin, onClose }) {
  const ref = useRef(null);
  const closing = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el.open) el.showModal();
    el.focus(); // otherwise the close button starts out with a focus ring
    el.scrollTop = 0;
    document.body.style.overflow = "hidden";
    if (!still()) {
      el.animate([fromCard(el, origin), { transform: "none", opacity: 1 }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.45, 0.64, 1)", // overshoots, then settles
      });
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [origin]);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    const el = ref.current;
    if (still()) return onClose();
    el.animate([{ transform: "none", opacity: 1 }, fromCard(el, origin)], {
      duration: 220,
      easing: "ease-in",
      fill: "forwards",
    }).finished.then(onClose);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      tabIndex={-1}
      onClose={() => !closing.current && onClose()}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === ref.current && close()}
      className="no-scrollbar outline-none m-auto w-[min(44rem,92vw)] max-h-[88vh] overflow-y-auto overscroll-contain rounded-3xl border border-latte-surface2 dark:border-mocha-surface2 bg-latte-base dark:bg-mocha-base p-0 text-latte-text dark:text-mocha-text shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="space-y-5 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="project-title" className="text-3xl font-extrabold text-latte-mauve dark:text-mocha-mauve">
            {project.emoji && <span aria-hidden="true" className="mr-2">{project.emoji}</span>}
            {project.title}
          </h2>
          <button onClick={close} aria-label="Close" className="rounded-full p-2 hover:bg-latte-surface0 dark:hover:bg-mocha-surface0">
            <X className="w-6 h-6" />
          </button>
        </div>
        {project.image && <img src={project.image} alt="" className="w-full max-h-72 rounded-2xl object-cover object-top" />}
        <TechTags tech={project.tech} onBase />

        <section className="rounded-2xl bg-latte-surface0 dark:bg-mocha-surface0 p-4">
          <h3 className={heading}>Why I made it</h3>
          <p className="mt-1 leading-relaxed">{project.why}</p>
        </section>
        <section className="space-y-3">
          <h3 className={heading}>What goes into it</h3>
          {project.how.map((text) => (
            <p key={text} className="leading-relaxed">{text}</p>
          ))}
        </section>
        <section>
          <h3 className={heading}>Where it's at</h3>
          <p className="mt-1 leading-relaxed">{project.next}</p>
        </section>
        {project.gallery && (
          <div className="grid gap-3 sm:grid-cols-2">
            {project.gallery.map((g) => (
              <figure key={g.src} className={`${g.wide ? "sm:col-span-2" : ""} overflow-hidden rounded-2xl bg-latte-surface0 dark:bg-mocha-surface0`}>
                <img src={g.src} alt={g.caption} loading="lazy" className={g.wide ? "w-full h-auto bg-white" : "h-52 w-full object-cover"} />
                <figcaption className="px-3 py-2 text-sm">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <ProjectLinks project={project} details={false} />
      </div>
    </dialog>
  );
}
