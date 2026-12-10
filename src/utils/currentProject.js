import { useEffect, useState } from "react";

export const OWNER = "arrowboy47";

// Blog post to link for a repo, when one exists.
export const REPO_POSTS = {
  mywebsite: "sitecreation",
  "recipe-swipe": "recipe-pipeline",
  coffee_orders: "coffee-site",
  "jadu-skills": "stack-update-july",
};

let request;

// Most recently pushed public repo (forks and the profile README repo excluded).
function fetchCurrentRepo() {
  request ??= fetch(`https://api.github.com/users/${OWNER}/repos?sort=pushed&per_page=20`)
    .then((res) => (res.ok ? res.json() : []))
    .then((repos) => repos.find((r) => !r.fork && r.name !== OWNER) ?? null)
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
