/**
 * GitHub Repository Discovery Service
 *
 * Fetches public repositories for the configured GitHub user using GitHub's
 * unauthenticated public REST API, caches responses in localStorage, handles
 * rate limits/network errors gracefully, and strictly separates:
 *   1. Manually curated portfolio projects (authoritative overrides)
 *   2. Automatically discovered public GitHub repositories
 *   3. Hidden or excluded repositories (forks, experiments, hiddenRepos)
 */

import { getGithubDiscoveryConfig, getProjects } from "../api/portfolioApi.js";
import { cleanUrl, extractGitHubRepoName, normalizeProjectLinks } from "../utils/projectHelpers.js";

const CACHE_KEY = "sj_portfolio_github_repos_v1";
let inflightRequest = null;

/**
 * Convert kebab-case or snake_case repository names into readable titles
 * without inventing extra marketing copy.
 */
export function formatRepoDisplayName(repoName) {
    if (!repoName) return "Untitled Repository";
    return String(repoName)
        .replace(/[-_]+/g, " ")
        .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

function readCache(username) {
    try {
        if (typeof window === "undefined" || !window.localStorage) return null;
        const raw = window.localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.username !== username || !Array.isArray(parsed.repos)) {
            return null;
        }
        return parsed;
    } catch {
        return null;
    }
}

function writeCache(username, repos) {
    try {
        if (typeof window === "undefined" || !window.localStorage) return;
        window.localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
                username,
                timestamp: Date.now(),
                repos
            })
        );
    } catch {
        // Ignore storage quota / privacy mode errors
    }
}

/**
 * Pure classification function separating curated vs discovered vs excluded repos.
 * Exported separately so it can be unit-tested in Node without DOM/network.
 */
export function processGitHubRepositories(rawRepos, curatedProjects, config) {
    const curatedRepoNames = new Set();
    (curatedProjects || []).forEach((proj) => {
        const links = normalizeProjectLinks(proj);
        const repoName = extractGitHubRepoName(links.github);
        if (repoName) curatedRepoNames.add(repoName);
    });

    const hiddenSet = new Set(
        (config?.hiddenRepos || []).map((name) => String(name).trim().toLowerCase())
    );
    const excludedKeywords = (config?.excludedKeywords || []).map((k) =>
        String(k).trim().toLowerCase()
    );
    const overrides = config?.repoOverrides || {};
    const excludeForks = config?.excludeForks !== false;

    const discovered = [];
    let excludedCount = 0;

    (rawRepos || []).forEach((repo) => {
        if (!repo || !repo.name) return;
        const lowerName = repo.name.toLowerCase();

        // 1. Curated projects always take priority over auto-discovered metadata
        if (curatedRepoNames.has(lowerName)) {
            return;
        }

        const override =
            overrides[repo.name] ||
            overrides[lowerName] ||
            null;

        // 2. Explicitly hidden repositories are excluded
        if (hiddenSet.has(lowerName)) {
            excludedCount++;
            return;
        }

        // 3. Exclude forks, archived, disabled, or obvious experiment keywords unless overridden
        if (!override) {
            if (excludeForks && repo.fork) {
                excludedCount++;
                return;
            }
            if (repo.archived || repo.disabled) {
                excludedCount++;
                return;
            }
            const haystack = `${lowerName} ${(repo.description || "").toLowerCase()}`;
            if (excludedKeywords.some((kw) => kw && haystack.includes(kw))) {
                excludedCount++;
                return;
            }
        }

        discovered.push({
            id: `gh-${repo.id}`,
            repoName: repo.name,
            title: override?.title || formatRepoDisplayName(repo.name),
            description: override?.description ?? cleanUrl(repo.description),
            language: repo.language || null,
            topics: Array.isArray(repo.topics) ? repo.topics : [],
            stars: Number(repo.stargazers_count) || 0,
            updatedAt: repo.pushed_at || repo.updated_at || null,
            category: override?.category || null,
            projectType: override?.projectType || "GitHub Repository",
            status: override?.status || "Auto-Discovered",
            links: {
                github: cleanUrl(repo.html_url),
                live: cleanUrl(override?.liveUrl ?? repo.homepage)
            }
        });
    });

    return {
        discovered,
        excludedCount,
        curatedRepoCount: curatedRepoNames.size
    };
}

/**
 * Fetch and process public GitHub repositories for the portfolio.
 * Never throws; returns a predictable status object.
 */
export async function fetchDiscoveredGitHubRepos({ forceRefresh = false } = {}) {
    const [config, curatedProjects] = await Promise.all([
        getGithubDiscoveryConfig(),
        getProjects()
    ]);

    if (!config?.enabled || !config?.username) {
        return {
            status: "disabled",
            discovered: [],
            excludedCount: 0,
            syncedAt: null,
            message: null
        };
    }

    const username = config.username;
    const ttlMs = (config.cacheDurationMinutes || 30) * 60 * 1000;
    const cached = readCache(username);

    if (!forceRefresh && cached && Date.now() - cached.timestamp < ttlMs) {
        const processed = processGitHubRepositories(cached.repos, curatedProjects, config);
        return {
            status: "cached",
            discovered: processed.discovered,
            excludedCount: processed.excludedCount,
            syncedAt: cached.timestamp,
            message: null
        };
    }

    try {
        if (!inflightRequest) {
            inflightRequest = fetch(
                `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
                {
                    headers: {
                        Accept: "application/vnd.github+json"
                    }
                }
            ).finally(() => {
                inflightRequest = null;
            });
        }

        const response = await inflightRequest;

        if (!response.ok) {
            const isRateLimited = response.status === 403 || response.status === 429;
            if (cached) {
                const processed = processGitHubRepositories(cached.repos, curatedProjects, config);
                return {
                    status: "stale-cache",
                    discovered: processed.discovered,
                    excludedCount: processed.excludedCount,
                    syncedAt: cached.timestamp,
                    message: isRateLimited
                        ? "GitHub API rate limit reached. Showing cached repository snapshot."
                        : "GitHub API temporarily unavailable. Showing cached repository snapshot."
                };
            }
            return {
                status: isRateLimited ? "rate-limited" : "unavailable",
                discovered: [],
                excludedCount: 0,
                syncedAt: null,
                message: isRateLimited
                    ? "GitHub public API rate limit reached. Curated portfolio projects remain fully available."
                    : "Unable to reach GitHub right now. Curated portfolio projects remain fully available."
            };
        }

        const rawRepos = await response.json();
        if (!Array.isArray(rawRepos)) {
            throw new Error("Unexpected GitHub API response shape");
        }

        writeCache(username, rawRepos);
        const processed = processGitHubRepositories(rawRepos, curatedProjects, config);

        return {
            status: "live",
            discovered: processed.discovered,
            excludedCount: processed.excludedCount,
            syncedAt: Date.now(),
            message: null
        };
    } catch {
        if (cached) {
            const processed = processGitHubRepositories(cached.repos, curatedProjects, config);
            return {
                status: "stale-cache",
                discovered: processed.discovered,
                excludedCount: processed.excludedCount,
                syncedAt: cached.timestamp,
                message: "Offline or network restricted. Showing cached GitHub repository snapshot."
            };
        }

        return {
            status: "unavailable",
            discovered: [],
            excludedCount: 0,
            syncedAt: null,
            message: "GitHub repository sync is currently unavailable offline. Curated projects are unaffected."
        };
    }
}
