import { useEffect } from "react";
// src/PostPage.jsx
import { useParams, useNavigate, Link } from "react-router-dom";
import SideMenu from "./SideMenu.jsx";
import { getAllPosts } from "./utils/loadPosts.js";
import { marked } from "marked";
import PageBackground from "./PageBackground.jsx";
import blogLight from "./assets/backgrounds/blog-light.png";
import blogDark from "./assets/backgrounds/blog-dark.png";

const linkClass = "font-semibold text-latte-mauve dark:text-mocha-mauve hover:underline";

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function PostPage({ theme, setTheme }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  const post = posts[index];

  // Prev/next links keep the same component mounted, so scroll up by hand.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <PageBackground theme={theme} lightImage={blogLight} darkImage={blogDark}>
        <div className="min-h-screen flex items-center justify-center">
          <h1 className="text-3xl font-semibold">Post not found.</h1>
        </div>
      </PageBackground>
    );
  }

  const newer = posts[index - 1]; // posts are sorted newest first
  const older = posts[index + 1];
  const minutes = Math.max(1, Math.round(post.content.split(/\s+/).length / 220));

  return (
    <PageBackground theme={theme} lightImage={blogLight} darkImage={blogDark}>
      <div className="min-h-screen flex flex-col text-latte-text dark:text-mocha-text">
        <SideMenu setTheme={setTheme} />
        <main className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-16">
          <article className="rounded-3xl border border-latte-surface2 dark:border-mocha-surface2 bg-latte-base dark:bg-mocha-base shadow-xl px-5 py-8 sm:px-10">
            <Link to="/blog" className={linkClass}>
              ← Back to Blog
            </Link>
            <header className="mt-5 mb-8 border-b border-latte-surface1 dark:border-mocha-surface1 pb-6">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-latte-mauve dark:text-mocha-mauve">{post.title}</h1>
              <p className="mt-3 text-sm text-latte-subtext0 dark:text-mocha-subtext0">
                {formatDate(post.date)} · {minutes} min read
              </p>
              {post.description && <p className="mt-3 text-lg italic">{post.description}</p>}
            </header>
            <div className="prose max-w-none dark:prose-invert prose-headings:text-latte-mauve dark:prose-headings:text-mocha-mauve prose-a:text-latte-mauve dark:prose-a:text-mocha-mauve prose-code:text-latte-mauve dark:prose-code:text-mocha-mauve prose-strong:text-latte-text dark:prose-strong:text-mocha-text prose-li:text-latte-text dark:prose-li:text-mocha-text prose-p:text-latte-text dark:prose-p:text-mocha-text prose-img:mx-auto prose-img:max-h-[32rem] prose-img:w-auto prose-img:rounded-2xl prose-figcaption:text-center">
              <div
            // Links to other pages on this site must not reload it, or the music stops.
            onClick={(e) => {
              const href = e.target.closest("a")?.getAttribute("href");
              if (!href?.startsWith("/") || e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              navigate(href);
            }}
            dangerouslySetInnerHTML={{ __html: marked(post.content) }}
          />
            </div>
            <nav className="mt-10 flex justify-between gap-4 border-t border-latte-surface1 dark:border-mocha-surface1 pt-5 text-sm">
              {older ? <Link to={`/blog/${older.slug}`} className={linkClass}>← {older.title}</Link> : <span />}
              {newer && <Link to={`/blog/${newer.slug}`} className={`text-right ${linkClass}`}>{newer.title} →</Link>}
            </nav>
          </article>
        </main>
      </div>
    </PageBackground>
  );
}