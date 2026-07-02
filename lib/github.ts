const GITHUB_USERNAME = "YALYMA";
const GITHUB_API = "https://api.github.com";

export interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  fork: boolean;
}

export interface GithubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

async function githubFetch<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${GITHUB_API}${path}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 }, // ISR — 1h
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getGithubProfile() {
  return githubFetch<GithubProfile>(`/users/${GITHUB_USERNAME}`);
}

export async function getGithubRepos() {
  const repos = await githubFetch<GithubRepo[]>(
    `/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`
  );
  return (repos ?? []).filter((r) => !r.fork);
}

export function computeLanguageBreakdown(repos: GithubRepo[]) {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const total = Array.from(counts.values()).reduce((a, b) => a + b, 0) || 1;
  return Array.from(counts.entries())
    .map(([language, count]) => ({
      language,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, 6);
}
