import { useEffect, useState } from "react";

export const OWNER = "arrowboy47";

// Blog post to link for a repo, when one exists.
export const REPO_POSTS = {
  "recipe-swipe": "recipe-pipeline",
  coffee_orders: "coffee-site",
  "jadu-skills": "stack-update-july",
};

let request;

// Repos that are not "projects": this site, config files, the profile README.
const SKIP = new Set(["mywebsite", "dotfiles", OWNER]);

// Most recently pushed public project repo (forks excluded).
function fetchCurrentRepo() {
  request ??= fetch(`https://api.github.com/users/${OWNER}/repos?sort=pushed&per_page=20`)
    .then((res) => (res.ok ? res.json() : []))
    .then((repos) => repos.find((r) => !r.fork && !SKIP.has(r.name)) ?? null)
    .catch(() => null);
  return request;
}

// undefined while loading, null if GitHub is unavailable.
export function useCurrentRepo() {
  const [repo, setRepo] = useState(undefined);
  useEffect(() => {
    fetchCurrentRepo().then(setRepo);
  }, []);
  return repo;
}
