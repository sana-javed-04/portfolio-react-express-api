import { useEffect, useMemo, useState } from "react";
import {
    FaSearch,
    FaLayerGroup,
    FaGithub,
    FaExternalLinkAlt,
    FaSyncAlt,
    FaStar,
    FaCodeBranch
} from "react-icons/fa";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import { getProjects } from "../api/portfolioApi";
import { fetchDiscoveredGitHubRepos } from "../services/githubDiscovery";
import { CATEGORY_ORDER, normalizeProjectCategory } from "../utils/projectHelpers";

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All Projects");

    // Auto-discovered GitHub repositories state
    const [ghState, setGhState] = useState({
        loading: true,
        status: "loading",
        discovered: [],
        excludedCount: 0,
        message: null
    });

    useEffect(() => {
        async function loadAllProjects() {
            try {
                const data = await getProjects();
                setProjects(data || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadAllProjects();
    }, []);

    useEffect(() => {
        let mounted = true;
        async function syncGitHub() {
            const result = await fetchDiscoveredGitHubRepos();
            if (!mounted) return;
            setGhState({
                loading: false,
                status: result.status,
                discovered: result.discovered || [],
                excludedCount: result.excludedCount || 0,
                message: result.message || null
            });
        }
        syncGitHub();
        return () => {
            mounted = false;
        };
    }, []);

    async function handleRefreshGitHub() {
        setGhState((prev) => ({ ...prev, loading: true }));
        const result = await fetchDiscoveredGitHubRepos({ forceRefresh: true });
        setGhState({
            loading: false,
            status: result.status,
            discovered: result.discovered || [],
            excludedCount: result.excludedCount || 0,
            message: result.message || null
        });
    }

    // Build categories dynamically containing ONLY categories that have actual projects
    const categories = useMemo(() => {
        const present = new Set(projects.map((p) => normalizeProjectCategory(p.category)));
        const ordered = CATEGORY_ORDER.filter(
            (cat) => cat === "All Projects" || present.has(cat)
        );
        // Append any custom categories outside CATEGORY_ORDER if added later
        present.forEach((cat) => {
            if (!ordered.includes(cat)) ordered.push(cat);
        });
        return ordered;
    }, [projects]);

    const filteredProjects = useMemo(() => {
        const q = search.toLowerCase().trim();
        return projects.filter((project) => {
            const normCategory = normalizeProjectCategory(project.category);

            const matchesSearch =
                !q ||
                (project.title && project.title.toLowerCase().includes(q)) ||
                (project.shortDescription && project.shortDescription.toLowerCase().includes(q)) ||
                (project.fullDescription && project.fullDescription.toLowerCase().includes(q)) ||
                (project.description && project.description.toLowerCase().includes(q)) ||
                normCategory.toLowerCase().includes(q) ||
                (project.projectType && project.projectType.toLowerCase().includes(q)) ||
                (Array.isArray(project.techStack) &&
                    project.techStack.some((t) => t.toLowerCase().includes(q)));

            const matchesCategory =
                category === "All Projects" || normCategory === category;

            return matchesSearch && matchesCategory;
        });
    }, [projects, search, category]);

    const filteredDiscovered = useMemo(() => {
        const q = search.toLowerCase().trim();
        if (!q) return ghState.discovered;
        return ghState.discovered.filter((repo) => {
            return (
                repo.title.toLowerCase().includes(q) ||
                repo.repoName.toLowerCase().includes(q) ||
                (repo.description && repo.description.toLowerCase().includes(q)) ||
                (repo.language && repo.language.toLowerCase().includes(q)) ||
                repo.topics.some((t) => t.toLowerCase().includes(q))
            );
        });
    }, [ghState.discovered, search]);

    const hasActiveFilters = category !== "All Projects" || search.trim().length > 0;

    if (loading) {
        return (
            <main className="editorial-projects-page" id="main-content">
                <div className="container" style={{ paddingTop: "140px", minHeight: "75vh", textAlign: "center" }}>
                    <div className="editorial-spinner"></div>
                    <p className="loading-label">Loading Engineering Projects...</p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="editorial-projects-page" id="main-content">
                <div className="container" style={{ paddingTop: "140px", textAlign: "center" }}>
                    <h2 className="editorial-section-title">{error}</h2>
                </div>
            </main>
        );
    }

    return (
        <main className="editorial-projects-page" id="main-content">
            <SEO
                title="Projects — Full-Stack & Engineering Catalog"
                description="Explore full-stack web applications, REST APIs, responsive React interfaces, mobile apps, and academic systems built by Sana Javed."
                canonical="/projects"
            />

            <section className="projects-catalog-header-section">
                <div className="container">
                    <span className="section-eyebrow">TECHNICAL CATALOG</span>
                    <h1 className="editorial-page-heading">
                        Engineering <span className="highlight-text">Projects &amp; Case Studies</span>
                    </h1>
                    <p className="page-intro-subtitle">
                        Curated full-stack applications, internship deliveries, mobile apps, and academic systems verified against repository sources and real assets.
                    </p>

                    {/* Clean Minimal Filter Bar */}
                    <div className="projects-filter-bar">
                        <div className="filter-controls-row">
                            <div className="search-box-wrapper">
                                <FaSearch className="search-icon" aria-hidden="true" />
                                <input
                                    type="text"
                                    className="editorial-search-input"
                                    placeholder="Search by title, stack (React, TypeScript, Flutter), or type..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Escape") setSearch("");
                                    }}
                                    aria-label="Search projects"
                                />
                                {search && (
                                    <button
                                        className="clear-search-btn"
                                        onClick={() => setSearch("")}
                                        type="button"
                                        aria-label="Clear search query"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>

                            <div className="catalog-meta-counter">
                                <span className="counter-text">
                                    Showing <strong>{filteredProjects.length}</strong> of{" "}
                                    <strong>{projects.length}</strong> curated
                                </span>
                                {hasActiveFilters && (
                                    <button
                                        type="button"
                                        className="reset-filter-btn"
                                        onClick={() => {
                                            setCategory("All Projects");
                                            setSearch("");
                                        }}
                                    >
                                        Clear filters
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Single Minimal Category Pill Track */}
                        <div
                            className="category-pills-track"
                            role="tablist"
                            aria-label="Filter projects by category"
                        >
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    role="tab"
                                    aria-selected={category === cat}
                                    className={
                                        category === cat
                                            ? "category-tab-btn active-tab"
                                            : "category-tab-btn"
                                    }
                                    onClick={() => setCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Curated Projects Grid */}
            <section className="section projects-grid-section">
                <div className="container">
                    {filteredProjects.length === 0 ? (
                        <div className="empty-catalog-state">
                            <span className="empty-icon">
                                <FaLayerGroup />
                            </span>
                            <h3>No Curated Projects Match Your Filter</h3>
                            <p>
                                Try searching for another technology, keyword, or reset the active category filter.
                            </p>
                            <button
                                type="button"
                                className="btn-primary-action"
                                onClick={() => {
                                    setSearch("");
                                    setCategory("All Projects");
                                }}
                            >
                                Show All Projects
                            </button>
                        </div>
                    ) : (
                        <div className="projects-editorial-grid">
                            {filteredProjects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Separated Auto-Discovered GitHub Repositories Section */}
            <section className="section github-discovery-section" aria-label="GitHub Auto-Discovered Repositories">
                <div className="container">
                    <div className="github-discovery-header">
                        <div>
                            <span className="section-eyebrow">OPEN SOURCE FEED</span>
                            <h2 className="editorial-section-title">
                                Additional GitHub Repositories
                            </h2>
                            <p className="discovery-subtitle">
                                Public non-fork repositories synced automatically from{" "}
                                <a
                                    href="https://github.com/sana-javed-04"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-accent-link"
                                >
                                    @sana-javed-04
                                </a>{" "}
                                that have not yet been promoted into full portfolio case studies.
                            </p>
                        </div>

                        <div className="discovery-status-bar">
                            <span className={`sync-status-pill status-${ghState.status}`}>
                                {ghState.loading
                                    ? "Syncing GitHub..."
                                    : ghState.status === "live"
                                    ? "Live Synced"
                                    : ghState.status === "cached"
                                    ? "Cached Sync"
                                    : ghState.status === "stale-cache"
                                    ? "Offline Snapshot"
                                    : "Sync Unavailable"}
                            </span>
                            <button
                                type="button"
                                className="btn-refresh-github"
                                onClick={handleRefreshGitHub}
                                disabled={ghState.loading}
                                title="Refresh GitHub repositories"
                            >
                                <FaSyncAlt className={ghState.loading ? "spin-icon" : ""} />
                                <span>Refresh</span>
                            </button>
                        </div>
                    </div>

                    {ghState.message && (
                        <div className="discovery-notice-banner" role="status">
                            {ghState.message}
                        </div>
                    )}

                    {!ghState.loading && filteredDiscovered.length > 0 ? (
                        <div className="discovered-repos-grid">
                            {filteredDiscovered.map((repo) => (
                                <article key={repo.id} className="discovered-repo-card">
                                    <div className="repo-card-top">
                                        <span className="repo-type-badge">
                                            <FaCodeBranch /> {repo.projectType}
                                        </span>
                                        {repo.language && (
                                            <span className="repo-lang-tag">{repo.language}</span>
                                        )}
                                    </div>

                                    <h3 className="repo-card-title">{repo.title}</h3>

                                    <p className="repo-card-desc">
                                        {repo.description || "No repository description provided on GitHub."}
                                    </p>

                                    {repo.topics.length > 0 && (
                                        <div className="repo-topics-list">
                                            {repo.topics.slice(0, 4).map((topic) => (
                                                <span key={topic} className="tech-pill">
                                                    {topic}
                                                </span>
                                            ))}
                                        </div>
                                    )}

                                    <div className="repo-card-footer">
                                        <div className="repo-meta-info">
                                            {repo.updatedAt && (
                                                <span>
                                                    Updated{" "}
                                                    {new Date(repo.updatedAt).toLocaleDateString("en-US", {
                                                        month: "short",
                                                        year: "numeric"
                                                    })}
                                                </span>
                                            )}
                                            {repo.stars > 0 && (
                                                <span className="repo-stars">
                                                    <FaStar /> {repo.stars}
                                                </span>
                                            )}
                                        </div>

                                        <div className="repo-links-row">
                                            {repo.links.live && (
                                                <a
                                                    href={repo.links.live}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="icon-action-btn"
                                                    title="Live Demo"
                                                    aria-label={`Live demo for ${repo.title}`}
                                                >
                                                    <FaExternalLinkAlt />
                                                </a>
                                            )}
                                            {repo.links.github && (
                                                <a
                                                    href={repo.links.github}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="icon-action-btn"
                                                    title="Source Code"
                                                    aria-label={`View GitHub source for ${repo.title}`}
                                                >
                                                    <FaGithub />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : !ghState.loading && !ghState.message ? (
                        <div className="discovery-empty-note">
                            All active non-excluded public GitHub repositories are already featured as curated case studies above.
                        </div>
                    ) : null}
                </div>
            </section>
        </main>
    );
}
