import { Link } from "react-router-dom";
import { OWNER, REPO_POSTS } from "./utils/currentProject.js";

export default function CurrentBanner({ repo }) {
  if (!repo) return null;
  const post = REPO_POSTS[repo.name];
  return (
    <div className="border-2 border-latte-mauve dark:border-mocha-mauve rounded-2xl bg-latte-surface0 dark:bg-mocha-surface0 shadow-md p-5 text-center text-latte-text dark:text-mocha-text">
      <p className="text-sm font-semibold uppercase tracking-wide">Currently working on</p>
      <p className="text-2xl font-bold text-latte-mauve dark:text-mocha-mauve">{repo.name}</p>
      {repo.description && <p className="mt-1">{repo.description}</p>}
      <div className="mt-2 flex justify-center gap-4 font-semibold text-latte-mauve dark:text-mocha-mauve">
        {post && <Link to={`/blog/${post}`} className="hover:underline">Read the post</Link>}
        <a href={`https://github.com/${OWNER}/${repo.name}`} target="_blank" rel="noopener noreferrer" className="hover:underline">
          View on GitHub
        </a>
      </div>
    </div>
  );
}
