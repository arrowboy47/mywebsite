import { Link, useLocation, useNavigate } from "react-router-dom";
import { ExternalLink } from "lucide-react";

const linkClass = "font-semibold text-latte-mauve dark:text-mocha-mauve hover:underline";

export function ProjectLinks({ project, details = true }) {
  const { search } = useLocation();

  // Remember where the card is, so the pop-up can grow out of it.
  const openFrom = (e) => {
    const r = e.currentTarget.closest("article").getBoundingClientRect();
    return { left: r.left, top: r.top, width: r.width, height: r.height };
  };
  const navigate = useNavigate();

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {details && (
        <button
          type="button"
          className={linkClass}
          onClick={(e) =>
            navigate(
              { pathname: `/projects/${project.slug}`, search },
              { state: { origin: openFrom(e) }, preventScrollReset: true },
            )
          }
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
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl border bg-latte-surface0 dark:bg-mocha-surface0 border-latte-surface2 dark:border-mocha-surface2 shadow-md transition hover:-translate-y-1 hover:shadow-lg`}
    >
      {featured &&
        (project.image ? (
          <img src={project.image} alt="" className="w-full h-44 object-cover object-[center_30%]" />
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
