import SideMenu from "./SideMenu.jsx";
import PageBackground from "./PageBackground.jsx";
import CurrentBanner from "./CurrentBanner.jsx";
import { useCurrentRepo } from "./utils/currentProject.js";
import { Link } from "react-router-dom";
import projectsLight from "./assets/backgrounds/blog-light.png";
import projectsDark from "./assets/backgrounds/blog-dark.png";
import { Github, ExternalLink } from "lucide-react";
import CSpic from "./assets/photos/project/campsearch-home.png";
import RecipePic from "./assets/photos/project/recipe-swipe.png";
import ServerPic from "./assets/photos/project/homelab.jpg";
import HomarrPic from "./assets/photos/project/HomarrDB.png";
import JaduPic from "./assets/photos/project/jadu-agent.jpg";
import CoffeePic from "./assets/photos/project/coffee-site.png";

export default function ProjectsPage({ theme, setTheme }) {
  const current = useCurrentRepo();
  const projects = [
    {
      title: "DIY Smart Telescope (Planned)",
      description:
        "A 3D-printed GoTo telescope mount with a Raspberry Pi Zero as its brain. The first goal is simple: pick an object, point at it, and track it. After that comes the part I'm most excited about, logging every pointing event and fitting a model that corrects the mount's own errors.",
      tech: ["Raspberry Pi Zero W", "3D Printing", "INDI", "Stellarium", "Python"],
      post: "smart-telescope",
    },
    {
      title: "Local AI Server",
      description:
        "Two used AMD Radeon Pro V620s (64 GB of VRAM combined) in a secondhand HP workstation, running my models at home. The main model is split across both cards and served with vLLM, with smaller models alongside it for quick tasks. I wrote the tooling around it: health checks, memory guards, and a one-command rollback when an experiment goes wrong.",
      tech: ["ROCm", "vLLM", "llama.cpp", "Linux", "Python"],
      post: "two-gpus-one-model",
    },
    {
      title: "Model Router",
      description:
        "A small, fast classifier that reads each message to my AI agent and decides which local model should answer it, so a quick thank-you doesn't wait behind a big model. It runs on the CPU, falls back to the main model when unsure, and can be retrained on real traffic.",
      tech: ["Python", "scikit-learn", "Local LLMs"],
      post: "model-router",
    },
    {
      title: "readsync",
      description:
        "One reading position across every place I read or listen. Kavita is the source of truth, and my e-readers and audiobooks stay in step with it. Built on the open-source BookBridge with my own patches and a test-first approach to the fixes.",
      tech: ["Python", "Docker", "Kavita", "Audiobookshelf", "KOReader"],
      post: "readsync",
    },
    {
      title: "This Website",
      repo: "mywebsite",
      description:
        "The portfolio you're reading: a React and Vite site themed with Catppuccin, with a markdown blog and a live view of what I pushed to GitHub most recently.",
      tech: ["React", "Vite", "Tailwind CSS", "Vercel"],
      github: "https://github.com/arrowboy47/mywebsite",
      post: "sitecreation",
    },
    {
      title: "Homelab — thebigbox",
      description:
        "My self-hosted everything-server: a Lenovo IdeaCentre running Ubuntu 24.04 with ~30 Docker containers, reachable from anywhere over a self-hosted WireGuard VPN. Media: Jellyfin for movies/TV, Kima for streaming my music library to my phone through a reverse proxy, Audiobookshelf for audiobooks, Kavita for ebooks and manga, Bookshelf for reading tracking, and qBittorrent for downloads. Photos and files: Immich as my Google Photos replacement (with ML search and face recognition) and Nextcloud for file sync. Infrastructure: Pi-hole handling DNS ad-blocking for the whole network, Nginx Proxy Manager for routing and TLS, CouchDB powering live sync of my Obsidian vault across devices, and Homarr + Dashdot as dashboards. It also hosts the data layer for my AI projects — a Postgres personal data warehouse with a Dash dashboard, and Honcho, the memory backend for my personal AI agent. The whole box is watched by a monitoring daemon I built that auto-restarts failed services.",
      image: ServerPic,
      tech: ["Ubuntu 24.04", "Docker", "WireGuard", "Jellyfin", "Immich", "Nextcloud", "Pi-hole", "Postgres"],
      github: null,
      demo: "#",
    },
    {
      title: "Jadu — Personal AI Agent",
      description:
        "My always-on personal AI agent — the evolution of the OpenClaw design I blogged about in April. Jadu runs on the open-source Hermes agent runtime on my HP Z4 workstation, and I talk to it over Telegram from anywhere. It runs on local models on my own GPUs, so there are no API bills for day-to-day use. It has a curated library of skills, including custom ones I wrote for nightly planning, syncing my personal data warehouse, and keeping my infrastructure documentation up to date. It also has scheduled cron routines that run unattended: a nightly planner nudge, a 3am data sync, daily Obsidian housekeeping, and weekly memory cleanup. For long-term memory it uses Honcho, a user-modeling layer running on my homelab that builds a deepening model of me across conversations. It reads and writes my Obsidian vault, manages my calendar and email through Google Workspace, and hands bigger coding jobs off to a Claude Code build pipeline.",
      image: JaduPic,
      tech: ["Python", "Hermes Agent", "vLLM", "Telegram", "Honcho", "Obsidian"],
      repo: "jadu-skills",
      post: "stack-update-july",
      github: null,
      demo: "#",
    },
    {
      title: "Job Matching Agent",
      description:
        "A tool that answers one question: which of these jobs are actually worth my time? Hundreds of postings can use nearly the same wording while asking for very different things. This agent scans postings across 20+ applicant tracking systems (Greenhouse, Lever, Ashby, Workday and more), evaluates each one with a structured framework against my skills, experience, and interests, and ranks the results so the best fits rise to the top. Scores, links, and status land in a Google Sheet, so I can skip the digging and spend my time on the most relevant opportunities.",
      tech: ["Claude Code", "Node.js", "Google Sheets API", "Telegram"],
      github: "https://github.com/arrowboy47/career-ops",
      demo: "#",
    },
    {
      title: "CampSearch",
      repo: "campSearch",
      description:
        "A Flask app for finding a place to camp in California. It searches ~2,440 campsites scraped from the Forest Service, Recreation.gov, ReserveCalifornia, and The Dyrt — national forests, national and state parks, BLM land, and dispersed sites — with faceted filters on terrain, elevation, water, toilets, activities, fee, and open/closed status, plus fuzzy name search on top. Each campsite page carries a per-day weather forecast for your trip dates, nearby AllTrails hikes, and driving distance from your saved home address (or your device location if you're far from home). There's a Leaflet map of every site, a 'campsites near you' carousel on the homepage, and optional accounts for saving sites and building collections. Behind it is a data pipeline of idempotent, logged scrapers feeding a containerized Postgres, refreshed on a schedule — weather daily, everything else weekly.",
      image: CSpic,
      tech: ["Python", "Flask", "PostgreSQL", "Docker", "Leaflet", "OpenWeather API", "rapidfuzz"],
      github: "https://github.com/arrowboy47/campSearch",
      demo: "#",
    },
    {
      title: "Recipe Pipeline",
      repo: "recipe-swipe",
      post: "recipe-pipeline",
      description:
        "A pipeline that turns ad-heavy recipe blogs into a clean self-hosted cookbook. It harvests ~30 curated vegan and vegetarian sites through their WordPress REST APIs or sitemaps, extracts the schema.org recipe block from each page, canonicalizes and de-duplicates the URLs against a reject blacklist, and stages every survivor as a JSON record plus a hero image. Then a Tinder-style PWA — FastAPI backend, no-build vanilla JS frontend, Catppuccin theme — turns the staging folder into a deck of swipeable cards: right imports the recipe into Mealie via its stored JSON-LD, left blacklists it, up shows the full method before deciding. A nightly job parses ingredient strings and applies diet, course, and keyword tags. Runs in a container on the homelab, LAN-only, with a dry-run mode so a dev copy can't write to the real library.",
      image: RecipePic,
      tech: ["Python", "FastAPI", "Docker", "Mealie API", "schema.org JSON-LD", "PWA"],
      github: null,
      demo: "#",
    },
    {
      title: "Coffee Ordering Site",
      repo: "coffee_orders",
      post: "coffee-site",
      description:
        "A birthday gift for my girlfriend — a personal coffee ordering site where she picks drinks from a menu I built, hits order, and it sends me an email with what she wants. Includes an ingredients list and cost-per-drink so she can see how much she's saving vs. going out.",
      image: CoffeePic,
      tech: ["HTML/CSS/JS", "EmailJS", "Docker"],
      github: "https://github.com/arrowboy47/coffee_orders",
      demo: "#",
    },
  ];

  // The most recently pushed project moves to the top.
  const isCurrent = (p) => Boolean(current && p.repo === current.name);
  const ordered = [...projects].sort((a, b) => isCurrent(b) - isCurrent(a));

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

        {/* Main Content */}
        <main className="flex-grow max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
          {current && !projects.some(isCurrent) && <CurrentBanner repo={current} />}
          {ordered.map((project) => (
            <div
              key={project.title}
              className="flex flex-col md:flex-row items-center md:items-start gap-8 
                 border border-latte-surface2 dark:border-mocha-surface2 
                 rounded-2xl bg-latte-surface0 dark:bg-mocha-surface0 
                 shadow-md p-6"
            >
              {/* === Project Image === */}
              {project.image && (
                <div className="w-full md:w-1/2 rounded-xl overflow-hidden shadow-sm">
                  <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
                </div>
              )}

              {/* === Project Info === */}
              <div className={`w-full text-left space-y-3 ${project.image ? "md:w-1/2" : ""}`}>
                {isCurrent(project) && (
                  <span className="inline-block rounded-full border border-latte-mauve dark:border-mocha-mauve px-3 py-1 text-sm font-semibold text-latte-mauve dark:text-mocha-mauve">
                    Current Project
                  </span>
                )}
                {/* Title */}
                <h2 className="text-4xl font-bold text-latte-mauve dark:text-mocha-mauve">
                  {project.title}
                </h2>

                {/* Skills */}
                <p className="text-lg font-large text-latte-subtext1 dark:text-mocha-subtext1">
                  <b>Skills: </b> {project.tech.join(", ")}
                </p>

                {/* Description */}
                <p className="text-lg text-latte-text dark:text-mocha-text leading-relaxed">
                  {project.description}
                </p>

                {project.post && (
                  <Link
                    to={`/blog/${project.post}`}
                    className="mr-4 inline-block text-latte-mauve dark:text-mocha-mauve font-semibold hover:underline"
                  >
                    Read the post →
                  </Link>
                )}

                {/* Link to GitHub */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-latte-mauve dark:text-mocha-mauve font-semibold hover:underline"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Project Repository
                  </a>
                )}
              </div>
            </div>
          ))}
        </main>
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
