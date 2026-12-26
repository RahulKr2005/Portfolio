const GITHUB_USERNAME = "RahulKr2005";
const CACHE_KEY = `gh_repos_${GITHUB_USERNAME}_v2`;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

// Excluded repositories:
// - rainfallback & rainfallfront: backend/frontend components merged into the unified Rainfall project
// - rahulkr2005: GitHub profile README repo
// - curated project repos already represented with verified metadata & status in ProjectsInfo
const EXCLUDED_REPO_NAMES = new Set([
  "rainfallback",
  "rainfallfront",
  "rahulkr2005",
  "rainfall-inundation-prediction",
  "interview-coach-ai",
  "greengrid-smart-energy",
  "task-flow-ai",
  "task-manager",
  "calculator",
  "ticktacktoe",
  "portfolio",
  "e-commerce-website",
  "leetcode",
  "blog-platform-with-comments",
]);

function isValidHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function normalizeGitHubRepos(repos) {
  if (!Array.isArray(repos)) return [];

  return repos
    .filter((repo) => {
      if (!repo || repo.private || repo.fork) return false;
      const lowerName = String(repo.name || "").toLowerCase();
      if (!lowerName || EXCLUDED_REPO_NAMES.has(lowerName)) return false;
      if (repo.size === 0 && !repo.language && !repo.description) return false;
      return true;
    })
    .map((repo) => {
      const topics = Array.isArray(repo.topics) ? repo.topics : [];
      const tags = [repo.language, ...topics]
        .filter(Boolean)
        .filter((v, idx, arr) => arr.findIndex((x) => x.toLowerCase() === v.toLowerCase()) === idx);

      const demo = isValidHttpUrl(repo.homepage) ? repo.homepage.trim() : null;
      const status = demo ? "LIVE" : "SOURCE CODE AVAILABLE";

      return {
        id: `gh-${repo.id}`,
        title: repo.name.replace(/[-_]+/g, " "),
        description: repo.description ? repo.description.trim() : "Public GitHub repository.",
        language: repo.language || "Code",
        category: repo.language || "Software Project",
        filterCategories: [
          ...(repo.language ? [repo.language] : []),
          ...topics,
        ],
        tags: tags.length > 0 ? tags : ["GitHub"],
        status,
        featured: false,
        github: repo.html_url,
        demo,
      };
    });
}

export async function fetchPublicGitHubRepos(signal) {
  try {
    const cachedRaw = sessionStorage.getItem(CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS && Array.isArray(cached.repos)) {
        return { repos: cached.repos, fromCache: true };
      }
    }
  } catch {
    // Ignore storage access errors
  }

  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
    {
      signal,
      headers: {
        Accept: "application/vnd.github+json",
      },
    }
  );

  if (response.status === 403 || response.status === 429) {
    throw new Error("GitHub API rate limit reached. Showing curated projects.");
  }

  if (!response.ok) {
    throw new Error(`Unable to sync additional GitHub repositories (HTTP ${response.status}).`);
  }

  const rawRepos = await response.json();
  const normalized = normalizeGitHubRepos(rawRepos);

  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ timestamp: Date.now(), repos: normalized })
    );
  } catch {
    // Ignore storage quota errors
  }

  return { repos: normalized, fromCache: false };
}
