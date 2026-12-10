import SideMenu from "./SideMenu.jsx";
import PageBackground from "./PageBackground.jsx";
import CurrentBanner from "./CurrentBanner.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";
import { useCurrentRepo } from "./utils/currentProject.js";
import { CATEGORIES, FEATURED, projects } from "./data/projects.js";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import projectsLight from "./assets/backgrounds/blog-light.png";
import projectsDark from "./assets/backgrounds/blog-dark.png";
import { Github } from "lucide-react";

const sectionTitle = "text-3xl font-bold text-latte-mauve dark:text-mocha-mauve";
const panel =
  "rounded-2xl border border-latte-surface2 dark:border-mocha-surface2 bg-latte-surface0 dark:bg-mocha-surface0 shadow-md";

export default function ProjectsPage({ theme, setTheme }) {
  const current = useCurrentRepo();
  const isCurrent = (p) => Boolean(current && p.repo === current.name);

  // The filter lives in the URL, so Back from a project page restores it.
  const [params, setParams] = useSearchParams();
  const active = CATEGORIES.find((c) => c.id === params.get("category"));
  const shown = active ? [active] : CATEGORIES;
  const { slug } = useParams();
  const { state, search } = useLocation();
  const navigate = useNavigate();
  const opened = projects.find((p) => p.slug === slug);
  // Opened from a card: step back. Opened from a shared link: go to the list.
  const closeProject = () =>
    state?.origin ? navigate(-1) : navigate({ pathname: "/projects", search }, { replace: true });

  const filters = [{ id: null, name: "All" }, ...CATEGORIES];

  return (
    <PageBackground
      theme={theme}
      lightImage={projectsLight}
      darkImage={projectsDark}
    >
      <div className="min-h-screen flex flex-col text-latte-text dark:text-mocha-text">
        {/* Sidebar Drawer */}
        <SideMenu setTheme={setTheme} />

        {/* Header */}
        <header className="py-10 text-center">
          <h1 className="inline-block text-5xl font-extrabold text-latte-mauve dark:text-mocha-mauve px-8 py-4 border-4 border-latte-mauve dark:border-mocha-mauve rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
            Projects
          </h1>
        </header>

        <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-12">
          {current && !projects.some(isCurrent) && <CurrentBanner repo={current} />}

          <section className="space-y-4">
            <div className="text-center">
              <h2 className={`inline-block px-5 py-1 ${panel} ${sectionTitle}`}>Featured Projects</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {FEATURED.map((slug) => {
                const p = projects.find((x) => x.slug === slug);
                return <ProjectCard key={slug} project={p} featured isCurrent={isCurrent(p)} />;
              })}
            </div>
          </section>

          <div className="space-y-8">
            <nav aria-label="Project categories" className="flex flex-wrap justify-center gap-2">
              {filters.map((f) => {
                const selected = f.id === (active?.id ?? null);
                return (
                  <button
                    key={f.name}
                    onClick={() => setParams(f.id ? { category: f.id } : {}, { replace: true, preventScrollReset: true })}
                    aria-pressed={selected}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold shadow-sm transition ${
                      selected
                        ? "border-latte-mauve dark:border-mocha-mauve bg-latte-mauve dark:bg-mocha-mauve text-latte-base dark:text-mocha-base"
                        : "border-latte-surface2 dark:border-mocha-surface2 bg-latte-surface0 dark:bg-mocha-surface0 hover:bg-latte-surface1 dark:hover:bg-mocha-surface1"
                    }`}
                  >
                    {f.name}
                  </button>
                );
              })}
            </nav>

            {shown.map((category) => (
              <section key={category.id} className="space-y-4">
                <div className={`${panel} px-5 py-3`}>
                  <h2 className="text-2xl font-bold text-latte-mauve dark:text-mocha-mauve">{category.name}</h2>
                  <p className="text-sm text-latte-subtext1 dark:text-mocha-subtext1">{category.focus}</p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {projects
                    .filter((p) => p.categories.includes(category.id))
                    .map((p) => (
                      <ProjectCard key={p.slug} project={p} isCurrent={isCurrent(p)} />
                    ))}
                </div>
              </section>
            ))}
          </div>
        </main>
        {opened && (
          <ProjectModal key={opened.slug} project={opened} origin={state?.origin} onClose={closeProject} />
        )}
        {/* Footer */}
        <footer className="border-t border-latte-surface2 dark:border-mocha-surface2 bg-latte-surface0 dark:bg-mocha-surface0 py-4 px-6 flex items-center justify-between text-sm text-latte-subtext1 dark:text-mocha-subtext1">
          <p>© {new Date().getFullYear()} Aiden Kelly. All Rights Reserved.</p>
          <div className="flex gap-4">
            <a
              href="https://github.com/arrowboy47"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-latte-mauve dark:hover:text-mocha-mauve transition"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </footer>
      </div>
    </PageBackground>
  );
}
