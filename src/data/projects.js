import CSpic from "../assets/photos/project/campsearch-home.png";
import RecipePic from "../assets/photos/project/recipe-swipe.png";
import ServerPic from "../assets/photos/project/homelab-rack.jpg";
import JaduPic from "../assets/photos/project/jadu-agent.jpg";
import CoffeePic from "../assets/photos/project/coffee-site.png";
import LocalAiPic from "../assets/photos/project/local-ai.jpg";

export const CATEGORIES = [
  {
    id: "ai",
    name: "AI & Machine Learning",
    focus: "Agentic AI, local LLMs, model infrastructure, machine learning, and intelligent automation.",
  },
  {
    id: "data",
    name: "Data Engineering & Infrastructure",
    focus: "Data pipelines, ETL, databases, API integrations, synchronization, Docker, and infrastructure.",
  },
  {
    id: "apps",
    name: "Applications & Data Products",
    focus: "Full-stack development, data-driven applications, scoring and ranking systems, and user-facing tools.",
  },
  {
    id: "hardware",
    name: "Hardware & Experimental",
    focus: "Raspberry Pi, hardware integration, 3D printing, Python, and experimental engineering.",
  },
];

// Shown in the grid at the top of the Projects page, in this order.
export const FEATURED = ["jadu", "local-ai-server", "campsearch", "job-matching-agent"];

// summary is the card text; why, how and next fill the pop-up at /projects/<slug>.
// A project may list more than one category.
export const projects = [
    {
      title: "Jadu: Personal AI Agent",
      slug: "jadu",
      categories: ["ai"],
      emoji: "🤖",
      summary: "My own AI agent that lives on my hardware and handles planning, data syncs, and docs over Telegram.",
      why: "I wanted an assistant that actually knows my stuff (my notes, my calendar, my projects) instead of starting from zero every chat. This started back in April as a very ambitious design doc called OpenClaw, which I literally labeled the \"overkill\" version. Turns out a lot of the overkill was doable.",
      how: [
        "Jadu runs on the open-source Hermes agent runtime on my HP Z4 workstation, and I talk to it over Telegram from wherever I am. The models run on my own GPUs, so I'm not paying per message.",
        "It has a library of skills, including ones I wrote for nightly planning, syncing my personal data warehouse, and keeping my infrastructure docs up to date. Cron jobs handle the boring stuff while I sleep (a planner nudge, a 3am data sync, Obsidian housekeeping, memory cleanup).",
        "For long term memory it uses Honcho, which slowly builds up a picture of me across conversations. It also reads and writes my Obsidian vault, works with my calendar and email, and hands bigger coding jobs off to a Claude Code build pipeline.",
      ],
      next: "I keep tuning it. An agent with out of date knowledge of your setup is worse than no agent, so the docs get updated in the same session as any change.",
      image: JaduPic,
      tech: ["Python", "Hermes Agent", "vLLM", "Telegram", "Honcho", "Obsidian"],
      repo: "jadu-skills",
      post: "stack-update-july",
    },
    {
      title: "Local AI Server",
      slug: "local-ai-server",
      categories: ["ai"],
      emoji: "🔥",
      summary: "Two used server GPUs with 64 GB of VRAM between them, running my models at home.",
      why: "I wanted to run bigger models than my old Mac Mini could handle, and back in April I wrote that I had no idea how I'd afford a real AI server (though you have no idea how badly I wanted one). Used data center cards ended up being my way in.",
      how: [
        "It's two AMD Radeon Pro V620s in a secondhand HP workstation. The cards ship with no fans because they expect a server rack, so my first version of cooling was a script that slowed the GPU down whenever it got too hot. Blowers fixed that for real.",
        "The main model is split across both cards and served with vLLM, with smaller models next to it for quick tasks. I wrote tooling for health checks, memory guards, and a one command rollback for when an experiment goes wrong (it has already saved me).",
        "I also spent a while figuring out why the cards couldn't talk to each other directly. It was a BIOS setting. Of course it was.",
      ],
      next: "Still squeezing speed out of it.",
      image: LocalAiPic,
      tech: ["ROCm", "vLLM", "llama.cpp", "Linux", "Python"],
      post: "two-gpus-one-model",
    },
    {
      title: "Model Router",
      slug: "model-router",
      categories: ["ai"],
      emoji: "🚦",
      summary: "A little classifier that decides which of my local models should answer each message.",
      why: "Jadu felt slow. Saying \"thanks!\" was going to the same big model as a real debugging question, which is kind of silly.",
      how: [
        "The router reads each message and picks who answers: a small fast model for quick things, a writing model for drafts, a coding model for planned code, and the big one for anything that needs real thought.",
        "It runs on the CPU so it doesn't eat GPU memory. If it's unsure it sends the message to the big model, and if it breaks Jadu keeps working like normal.",
        "My favorite lesson was a very stats class one. Collecting more real messages didn't help it catch more quick ones, because the problem was class imbalance (most of what I send really does need the big model).",
      ],
      next: "It retrains on real traffic and only ships a new version if it's precise enough.",
      tech: ["Python", "scikit-learn", "Local LLMs"],
      post: "model-router",
    },
    {
      title: "Homelab: thebigbox",
      slug: "homelab",
      categories: ["data"],
      emoji: "🏠",
      summary: "My self-hosted everything server with about 30 Docker containers for media, files, networking, and data.",
      why: "It started as a media server and then I just kept finding things I could host myself. I've been using Linux for years and love open source software, so owning my own stuff instead of paying a bunch of subscriptions was an easy sell.",
      how: [
        "thebigbox is a Lenovo IdeaCentre running Ubuntu 24.04. I can reach it from anywhere over my own WireGuard VPN.",
        "Media is Jellyfin for movies and TV, Kima to stream my music to my phone, Audiobookshelf for audiobooks, Kavita for ebooks and manga, Bookshelf for tracking reading, and qBittorrent for downloads. Immich replaced Google Photos and Nextcloud handles file sync.",
        "Behind the scenes, Pi-hole blocks ads for the whole network, Nginx Proxy Manager handles routing and TLS, CouchDB keeps my Obsidian vault synced, and Homarr and Dashdot are the dashboards. It also holds the Postgres data warehouse (with a Dash dashboard) and Honcho, the memory for my agent.",
        "A monitoring daemon I built watches the whole thing and restarts services when they fall over, which they love to do when I'm not home.",
        "The router is homemade too. It's an old Dell OptiPlex running OPNsense, with the network split up so the printer and guest devices can't poke around the servers.",
      ],
      next: "There is always one more container.",
      image: ServerPic,
      tech: ["Ubuntu 24.04", "Docker", "WireGuard", "Jellyfin", "Immich", "Nextcloud", "Pi-hole", "Postgres"],
      gallery: [
        { src: "/posts/rack-table.jpg", caption: "The whole setup, tucked under a very old side table" },
        { src: "/posts/rack-night.jpg", caption: "Free mood lighting" },
        { src: "/posts/switches.jpg", caption: "Yes, I label my ports" },
        { src: "/posts/router-nic.jpg", caption: "The router getting its 10 gig card (rest in peace)" },
        { src: "/posts/selfhost-ecosystem.jpg", caption: "The self-hosting rabbit hole, mapped by Dan Nanni (study-notes.org)", wide: true },
      ],
    },
    {
      title: "readsync",
      slug: "readsync",
      categories: ["data"],
      emoji: "📚",
      summary: "One reading position across my e-readers, the web, and audiobooks.",
      why: "I read the same book on a Kindle, a Kobo, and in a browser, and sometimes I listen to it. Switching meant hunting for my page every single time.",
      how: [
        "Kavita holds the true position and everything else syncs to it, with progress mirrored to Fable. I'm building on the open source BookBridge project and patching it where my setup needs something different.",
        "Before building anything I ran a bunch of small experiments to see if each piece was even possible, like whether the e-reader plugin survives the device going to sleep. Much cheaper than finding out later.",
        "Both e-readers now push progress on their own. I did find a bug that rewrote one book every five minutes, so I wrote a failing test first and then the fix.",
      ],
      next: "Highlights and notes are next.",
      tech: ["Python", "Docker", "Kavita", "Audiobookshelf", "KOReader"],
      post: "readsync",
    },
    {
      title: "Recipe Pipeline",
      slug: "recipe-pipeline",
      categories: ["data"],
      emoji: "🥕",
      summary: "Turns ad-heavy recipe blogs into a clean cookbook that I approve by swiping.",
      repo: "recipe-swipe",
      post: "recipe-pipeline",
      why: "Every recipe I want to cook is hiding under someone's life story and six ads. I had a note full of links that I never cooked from because opening them was so annoying.",
      how: [
        "It collects recipes from about 30 vegan and vegetarian sites using their WordPress APIs or sitemaps, pulls out the structured recipe data, removes duplicates, and stages everything for review.",
        "Then I swipe through them like a dating app (right goes into Mealie, left gets blacklisted so it never comes back, up shows the full method). A nightly job parses ingredients and adds tags.",
        "It has a dry run mode because I once swiped a test recipe straight into my real library. Oops.",
      ],
      next: "In daily use, with a list of V2 ideas waiting.",
      image: RecipePic,
      tech: ["Python", "FastAPI", "Docker", "Mealie API", "schema.org JSON-LD", "PWA"],
    },
    {
      title: "CampSearch",
      slug: "campsearch",
      categories: ["apps"],
      emoji: "🏕️",
      summary: "Search about 2,600 California campsites with filters, maps, and weather forecasts.",
      repo: "campSearch",
      why: "I love being out in nature, it's such a great way to reset. Finding where to go meant jumping between the Forest Service, Recreation.gov, ReserveCalifornia and a dozen blogs, so I wanted one place that answers \"where can I camp this weekend?\"",
      how: [
        "It's a Flask app backed by Postgres, pulling from six different sources. You can filter by terrain, elevation, water, toilets, activities, fees, and whether it's open, plus fuzzy search by name.",
        "Each campsite has a daily weather forecast for your trip dates, nearby hiking trails, and the driving distance from home (or from wherever you are). There's a map, a campsites near you carousel, and optional accounts for saving spots into collections. It has light and dark themes and works on a phone.",
        "Apache Airflow runs the scrapers on a schedule so the data stays fresh.",
      ],
      next: "I'm working on a smarter search so something like \"somewhere quiet to fish near a lake\" actually works.",
      image: CSpic,
      tech: ["Python", "Flask", "PostgreSQL", "Docker", "Airflow", "Leaflet", "OpenWeather API", "rapidfuzz"],
      live: "https://campsearch.adduo.fyi",
      github: "https://github.com/arrowboy47/campSearch",
    },
    {
      title: "Job Matching Agent",
      slug: "job-matching-agent",
      categories: ["apps"],
      emoji: "🎯",
      summary: "Scores and ranks job postings so the best fits rise to the top.",
      why: "Hundreds of postings can use nearly the same words while asking for really different things. I'd rather a script do the sorting and spend my own time on the ones that actually fit.",
      how: [
        "I built it from scratch with Jadu. It pulls postings from public job boards like Greenhouse, Ashby, Lever, and Workday, and scores each one against my skills, experience, and interests using rules I set (role type, seniority, location, pay, and scam checks).",
        "Everything lands in a local database with a little dashboard, so I can see the best fits first, and I can check on it over Telegram.",
      ],
      next: "It's basically a ranking problem, which is a fun one for a stats person.",
      tech: ["Python", "SQLite", "Local LLMs", "Hermes Agent", "Telegram"],
      cardImage: "/posts/job-dashboard.png",
      gallery: [{ src: "/posts/job-dashboard.png", caption: "The dashboard, best matches on top", wide: true }],
    },
    {
      title: "Coffee Ordering Site",
      slug: "coffee-site",
      categories: ["apps"],
      summary: "A little cafe menu I built as a birthday gift, which emails me each order.",
      repo: "coffee_orders",
      post: "coffee-site",
      why: "My girlfriend is really into coffee, and we used to go out for it ALL the time. We both wanted to stop spending so much, so for her birthday I made her a cafe at home.",
      how: [
        "I come up with recipes (or more realistically learn them from YouTube, Instagram, or TikTok) and she orders them like it's a real cafe. When she orders, it emails me what she wants.",
        "It also lists ingredients and the cost per drink, so she can see how much she's saving. Plain HTML, CSS and JavaScript with EmailJS, running in Docker.",
      ],
      next: "I am the barista. The tips are not great.",
      image: CoffeePic,
      tech: ["HTML/CSS/JS", "EmailJS", "Docker"],
      github: "https://github.com/arrowboy47/coffee_orders",
    },
    {
      title: "DIY Smart Telescope (Planned)",
      slug: "smart-telescope",
      categories: ["hardware"],
      emoji: "🔭",
      summary: "A planned 3D printed telescope mount that learns to fix its own aim.",
      why: "I got a Raspberry Pi Zero for my birthday and wanted to give it a cool job. I also want to learn more astronomy, and it's secretly a data science project since every time it points somewhere I get a new data point.",
      how: [
        "The mount will be 3D printed in carbon fiber nylon, with the Pi on board for control and logging. I'm buying the optics, not making them.",
        "First it has to point at things and track them, using existing tools like INDI and Stellarium. After that I log where it meant to point vs where it ended up and fit a correction model, starting with a simple least squares one.",
      ],
      next: "Still planning! Parts and mistakes to come.",
      tech: ["Raspberry Pi Zero W", "3D Printing", "INDI", "Stellarium", "Python"],
      post: "smart-telescope",
    },
];
