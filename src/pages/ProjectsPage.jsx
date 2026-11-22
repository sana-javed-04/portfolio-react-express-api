import { useEffect, useState } from "react";
import { FaSearch, FaLayerGroup } from "react-icons/fa";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import { getProjects } from "../api/portfolioApi";

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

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

    const categories = [
        "All",
        ...new Set(projects.map((project) => project.category).filter(Boolean))
    ];

    const filteredProjects = projects.filter((project) => {
        const q = search.toLowerCase().trim();
        const matchesSearch =
            !q ||
            (project.title && project.title.toLowerCase().includes(q)) ||
            (project.description && project.description.toLowerCase().includes(q)) ||
            (project.shortDescription && project.shortDescription.toLowerCase().includes(q)) ||
            (project.fullDescription && project.fullDescription.toLowerCase().includes(q)) ||
            (project.category && project.category.toLowerCase().includes(q)) ||
            (project.projectType && project.projectType.toLowerCase().includes(q)) ||
            (Array.isArray(project.techStack) && project.techStack.some((t) => t.toLowerCase().includes(q)));

        const matchesCategory =
            category === "All" || project.category === category;

        return matchesSearch && matchesCategory;
    });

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
                description="Explore full-stack web applications, REST APIs, responsive React interfaces, mobile apps, and systems built by Sana Javed."
                canonical="/projects"
            />

            <section className="projects-catalog-header-section">
                <div className="container">
                    <span className="section-eyebrow">TECHNICAL CATALOG</span>
                    <h1 className="editorial-page-heading">
                        Engineering <span className="highlight-text">Projects &amp; Case Studies</span>
                    </h1>
                    <p className="page-intro-subtitle">
                        A curated archive of full-stack web applications, client solutions, system architectures, and mobile interfaces built with production engineering standards.
                    </p>

                    {/* Filter & Search Bar */}
                    <div className="projects-filter-bar">
                        {/* Search Input */}
                        <div className="search-box-wrapper">
                            <FaSearch className="search-icon" />
                            <input
                                type="text"
                                className="editorial-search-input"
                                placeholder="Search by project title, tech (e.g. React, Node, MongoDB, REST), or domain..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                aria-label="Search projects"
                            />
                            {search && (
                                <button
                                    className="clear-search-btn"
                                    onClick={() => setSearch("")}
                                    type="button"
                                    aria-label="Clear search"
                                >
                                    ✕
                                </button>
                            )}
                        </div>

                        {/* Category Filter Pills Bar */}
                        <div className="category-pills-scroll-track" role="tablist" aria-label="Project categories">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    role="tab"
                                    aria-selected={category === cat}
                                    className={category === cat ? "category-tab-btn active-tab" : "category-tab-btn"}
                                    onClick={() => setCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Results Counter */}
                    <div className="catalog-meta-counter">
                        <span className="counter-text">
                            Showing <strong>{filteredProjects.length}</strong> of <strong>{projects.length}</strong> engineering projects
                        </span>
                        {category !== "All" && (
                            <button
                                className="reset-filter-btn"
                                onClick={() => { setCategory("All"); setSearch(""); }}
                            >
                                Reset filters
                            </button>
                        )}
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="section projects-grid-section">
                <div className="container">
                    {filteredProjects.length === 0 ? (
                        <div className="empty-catalog-state">
                            <span className="empty-icon"><FaLayerGroup /></span>
                            <h3>No Projects Match Your Query</h3>
                            <p>Try searching for a different technology, keyword, or clear your category filter.</p>
                            <button
                                className="btn-primary-action"
                                onClick={() => { setSearch(""); setCategory("All"); }}
                            >
                                Reset Search Filters
                            </button>
                        </div>
                    ) : (
                        <div className="projects-editorial-grid">
                            {filteredProjects.map((project) => (
                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
