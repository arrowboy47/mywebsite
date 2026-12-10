import { Link, useLocation, useNavigate } from "react-router-dom";
import { ExternalLink } from "lucide-react";

const linkClass = "font-semibold text-latte-mauve dark:text-mocha-mauve hover:underline";

// Opens a project's pop-up, remembering the card so the pop-up can grow out of it.
function useOpenDetails(project) {
  const { search } = useLocation();
  const navigate = useNavigate();
  return (el) => {
    const r = el.closest("article").getBoundingClientRect();
    navigate(
      { pathname: `/projects/${project.slug}`, search },
      { state: { origin: { left: r.left, top: r.top, width: r.width, height: r.height } }, preventScrollReset: true },
    );
  };
}

export function ProjectLinks({ project, details = true }) {
  const openDetails = useOpenDetails(project);
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {details && (
        <button
          type="button"
          className={linkClass}
          onClick={(e) => openDetails(e.currentTarget)}
        >
          Details →
        </button>
      )}
      {project.post && (
        <Link to={`/blog/${project.post}`} className={linkClass}>
          Blog post
        </Link>
      )}
      {project.live && (
        <a href={project.live} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 ${linkClass}`}>
          <ExternalLink className="w-4 h-4" />
          Live site
        </a>
      )}
      {project.github && (
        <a href={project.github} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 ${linkClass}`}>
          <ExternalLink className="w-4 h-4" />
          Repository
        </a>
      )}
    </div>
  );
}

export function TechTags({ tech, onBase = false }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <li key={t} className={`rounded-full px-2.5 py-0.5 text-xs ${
          onBase ? "bg-latte-surface0 dark:bg-mocha-surface0" : "bg-latte-base dark:bg-mocha-base"
        }`}>
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function ProjectCard({ project, featured = false, isCurrent = false }) {
  const openDetails = useOpenDetails(project);
  const image = project.cardImage ?? project.image;

  // The whole card opens the pop-up; its own links and button keep working.
  const onClick = (e) => {
    if (e.target.closest("a, button") || window.getSelection()?.toString()) return;
    openDetails(e.currentTarget);
  };

  return (
    <article
      onClick={onClick}
      className={`cursor-pointer flex flex-col overflow-hidden rounded-2xl border bg-latte-surface0 dark:bg-mocha-surface0 border-latte-surface2 dark:border-mocha-surface2 shadow-md transition hover:-translate-y-1 hover:shadow-lg`}
    >
      {featured &&
        (image ? (
          <img src={image} alt="" className={`w-full h-44 object-cover ${project.cardImage ? "object-top" : "object-[center_30%]"}`} />
        ) : (
          <div aria-hidden="true" className="w-full h-44 flex items-center justify-center px-4 text-center text-2xl font-bold bg-latte-surface1 dark:bg-mocha-surface1 text-latte-mauve dark:text-mocha-mauve">
            {project.title}
          </div>
        ))}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {isCurrent && (
          <span className="self-start rounded-full border border-latte-mauve dark:border-mocha-mauve px-3 py-0.5 text-xs font-semibold text-latte-mauve dark:text-mocha-mauve">
            Current Project
          </span>
        )}
        <h3 className="text-xl font-bold text-latte-mauve dark:text-mocha-mauve">{project.title}</h3>
        <p>{project.summary}</p>
        <TechTags tech={project.tech} />
        <div className="mt-auto pt-1">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
