const GITHUB_USERNAME = "RahulKr2005";
const CACHE_KEY = `gh_repos_${GITHUB_USERNAME}_v1`;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

// Repositories already highlighted in Featured Projects (lowercase for matching)
const FEATURED_REPO_NAMES = new Set([
  "rainfall-inundation-prediction",
  "interview-coach-ai",
  "greengrid-smart-energy",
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
      if (!lowerName || lowerName === GITHUB_USERNAME.toLowerCase()) return false;
      if (FEATURED_REPO_NAMES.has(lowerName)) return false;
      // Exclude completely empty repos with no code, no language, and no description
      if (repo.size === 0 && !repo.language && !repo.description) return false;
      return true;
    })
    .map((repo) => {
      const topics = Array.isArray(repo.topics) ? repo.topics : [];
      const tags = [repo.language, ...topics]
        .filter(Boolean)
        .filter((v, idx, arr) => arr.findIndex((x) => x.toLowerCase() === v.toLowerCase()) === idx);

      return {
        id: repo.id,
        name: repo.name,
        description: repo.description ? repo.description.trim() : null,
        language: repo.language || null,
        tags,
        stars: Number(repo.stargazers_count || 0),
        forks: Number(repo.forks_count || 0),
        github: repo.html_url,
        demo: isValidHttpUrl(repo.homepage) ? repo.homepage.trim() : null,
        updatedAt: repo.updated_at,
      };
    });
}

export async function fetchPublicGitHubRepos(signal) {
  // Check sessionStorage cache first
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
    throw new Error("GitHub API rate limit reached. Please try again in a few minutes.");
  }

  if (!response.ok) {
    throw new Error(`Unable to fetch GitHub repositories (HTTP ${response.status}).`);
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
