import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaCheck, FaServer, FaDatabase, FaLayerGroup, FaCodeBranch } from "react-icons/fa";
import SEO from "../components/SEO";
import { getProjectBySlug, getProjects } from "../api/portfolioApi";

export default function ProjectDetailPage() {
    const { slug } = useParams();
    const [project, setProject] = useState(null);
    const [allProjects, setAllProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProjectData() {
            setLoading(true);
            try {
                const [found, list] = await Promise.all([
                    getProjectBySlug(slug),
                    getProjects()
                ]);
                setProject(found);
                setAllProjects(list || []);
            } finally {
                setLoading(false);
            }
        }
        loadProjectData();
    }, [slug]);

    if (loading) {
        return (
            <main className="case-study-loading-screen" id="main-content">
                <div className="container">
                    <div className="editorial-spinner"></div>
                    <p className="loading-label">Loading Engineering Case Study...</p>
                </div>
            </main>
        );
    }

    if (!project) {
        return (
            <main className="case-study-not-found-screen" id="main-content">
                <div className="container not-found-box">
                    <span className="error-code">404</span>
                    <h2>Project Not Found</h2>
                    <p>The case study you are looking for does not exist or may have been reorganized.</p>
                    <Link to="/projects" className="btn-primary-action">
                        <FaArrowLeft /> Back to All Projects
                    </Link>
                </div>
            </main>
        );
    }

    const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl !== "#");
    const githubLink = project.githubUrl || (project.github && project.github !== "#" ? project.github : null);
    const videoSrc = project.demoVideo || project.video;
    const coverImage = project.modalImage || project.cardImage || project.thumbnail;
    const gallery = project.gallery || project.images || [];

    const projectDescription = project.fullDescription || project.details || project.description;
    const hasTechnicalSpecs = Boolean(
        project.frontendArchitecture || project.backendArchitecture ||
        project.databaseIntegration || project.apiFunctionality ||
        project.frontend || project.backend || project.database
    );

    // Related projects for bottom exploration
    const relatedProjects = allProjects
        .filter((p) => p.slug !== project.slug && (p.category === project.category || p.featured))
        .slice(0, 3);

    const projectSchema = {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.shortDescription || project.description,
        author: {
            "@type": "Person",
            name: "Sana Javed",
            jobTitle: "Full-Stack Web Developer"
        },
        url: `https://portfolio-react-express-api.vercel.app/projects/${project.slug}`,
        programmingLanguage: (project.techStack || []).join(", ")
    };

    return (
        <main className="editorial-case-study-page" id="main-content">
            <SEO
                title={`${project.title} — Case Study`}
                description={project.shortDescription || project.description}
                canonical={`/projects/${project.slug}`}
                ogImage={coverImage || "/images/og-preview.png"}
                ogType="article"
                schema={projectSchema}
            />

            <div className="container case-study-container">
                {/* Breadcrumb Back Button */}
                <div className="case-study-nav-bar" data-aos="fade-down">
                    <Link to="/projects" className="back-link">
                        <FaArrowLeft className="back-icon" />
                        <span>All Projects Catalog</span>
                    </Link>
                    <span className="case-study-slug-indicator">projects / {project.slug}</span>
                </div>

                {/* Case Study Header Banner */}
                <header className="case-study-header" data-aos="fade-up">
                    <div className="header-meta-tags">
                        <span className="meta-pill category-pill">{project.category || "Full-Stack Web"}</span>
                        {project.projectType && <span className="meta-pill type-pill">{project.projectType}</span>}
                        {project.status && <span className="meta-pill status-pill">{project.status}</span>}
                    </div>

                    <h1 className="case-study-title">{project.title}</h1>

                    {project.shortDescription && (
                        <p className="case-study-subtitle">{project.shortDescription}</p>
                    )}

                    {/* Action Links Bar */}
                    <div className="case-study-action-bar">
                        {hasLiveDemo && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-case-action primary-action"
                            >
                                <span>Visit Live Application</span>
                                <FaExternalLinkAlt />
                            </a>
                        )}

                        {githubLink && (
                            <a
                                href={githubLink}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-case-action secondary-action"
                            >
                                <FaGithub />
                                <span>Explore GitHub Source</span>
                            </a>
                        )}
                    </div>
                </header>

                {/* Primary Media Showcase */}
                <section className="case-study-hero-media" data-aos="fade-up">
                    {videoSrc ? (
                        <div className="video-player-frame">
                            <video
                                controls
                                preload="metadata"
                                playsInline
                                className="showcase-video"
                            >
                                <source src={videoSrc} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    ) : coverImage ? (
                        <div className="cover-image-frame">
                            <img
                                src={coverImage}
                                alt={`${project.title} application screenshot`}
                                className="showcase-cover-image"
                                loading="eager"
                            />
                        </div>
                    ) : null}
                </section>

                {/* Two-Column Case Study Body */}
                <div className="case-study-body-grid">
                    {/* Left Column: Narrative & Technical Depth */}
                    <div className="case-study-narrative">
                        {/* 1. Overview */}
                        {projectDescription && (
                            <section className="narrative-section">
                                <h2 className="section-heading">Project Overview</h2>
                                <p className="narrative-paragraph">{projectDescription}</p>
                            </section>
                        )}

                        {/* 2. Problem Statement */}
                        {project.problemStatement && (
                            <section className="narrative-section problem-box">
                                <div className="section-label-tag">THE PROBLEM</div>
                                <h2 className="section-heading">Problem Statement</h2>
                                <p className="narrative-paragraph">{project.problemStatement}</p>
                            </section>
                        )}

                        {/* 3. Engineering Solution */}
                        {project.solution && (
                            <section className="narrative-section solution-box">
                                <div className="section-label-tag">THE ENGINEERING SOLUTION</div>
                                <h2 className="section-heading">Architectural Solution</h2>
                                <p className="narrative-paragraph">{project.solution}</p>
                            </section>
                        )}

                        {/* 4. Key Features & Capabilities */}
                        {project.features && project.features.length > 0 && (
                            <section className="narrative-section">
                                <h2 className="section-heading">Key Features &amp; Implementation</h2>
                                <ul className="features-checklist">
                                    {project.features.map((feature, idx) => (
                                        <li key={idx} className="feature-item">
                                            <span className="check-bullet"><FaCheck /></span>
                                            <span className="feature-text">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {/* 5. Development Challenges */}
                        {project.developmentChallenges && (
                            <section className="narrative-section challenges-box">
                                <h2 className="section-heading">Technical Challenges &amp; Key Decisions</h2>
                                <p className="narrative-paragraph">{project.developmentChallenges}</p>
                            </section>
                        )}

                        {/* 6. Additional Gallery Screenshots */}
                        {gallery.length > 1 && (
                            <section className="narrative-section">
                                <h2 className="section-heading">Interface Gallery</h2>
                                <div className="case-gallery-grid">
                                    {gallery.map((imgUrl, i) => (
                                        <div key={i} className="gallery-item-frame">
                                            <img
                                                src={imgUrl}
                                                alt={`${project.title} screenshot ${i + 1}`}
                                                loading="lazy"
                                                className="gallery-thumbnail"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Column: Sticky Technical Specifications Sidebar */}
                    <aside className="case-study-sidebar">
                        <div className="sticky-specs-card">
                            <h3 className="specs-card-title">Technical Specifications</h3>

                            {/* Tech Stack Pills */}
                            {project.techStack && project.techStack.length > 0 && (
                                <div className="spec-group">
                                    <span className="spec-label">TECHNOLOGY STACK</span>
                                    <div className="spec-pills-list">
                                        {project.techStack.map((tech) => (
                                            <span key={tech} className="spec-pill">{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Architectural Layers */}
                            {hasTechnicalSpecs && (
                                <div className="spec-group architecture-details">
                                    <span className="spec-label">SYSTEM ARCHITECTURE</span>

                                    {(project.frontendArchitecture || project.frontend) && (
                                        <div className="arch-row">
                                            <div className="arch-header">
                                                <FaLayerGroup className="arch-icon" />
                                                <strong>Frontend Layer</strong>
                                            </div>
                                            <p>{project.frontendArchitecture || project.frontend}</p>
                                        </div>
                                    )}

                                    {(project.backendArchitecture || project.backend) && (
                                        <div className="arch-row">
                                            <div className="arch-header">
                                                <FaServer className="arch-icon" />
                                                <strong>Backend &amp; API Layer</strong>
                                            </div>
                                            <p>{project.backendArchitecture || project.backend}</p>
                                        </div>
                                    )}

                                    {(project.databaseIntegration || project.database) && (
                                        <div className="arch-row">
                                            <div className="arch-header">
                                                <FaDatabase className="arch-icon" />
                                                <strong>Database &amp; Data Model</strong>
                                            </div>
                                            <p>{project.databaseIntegration || project.database}</p>
                                        </div>
                                    )}

                                    {project.apiFunctionality && (
                                        <div className="arch-row">
                                            <div className="arch-header">
                                                <FaCodeBranch className="arch-icon" />
                                                <strong>Endpoints &amp; Integration</strong>
                                            </div>
                                            <p>{project.apiFunctionality}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Project Metadata */}
                            <div className="spec-group metadata-rows">
                                <div className="meta-info-row">
                                    <span>Category:</span>
                                    <strong>{project.category || "Full-Stack"}</strong>
                                </div>
                                <div className="meta-info-row">
                                    <span>Type:</span>
                                    <strong>{project.projectType || "Personal Project"}</strong>
                                </div>
                                <div className="meta-info-row">
                                    <span>Status:</span>
                                    <strong>{project.status || "Completed"}</strong>
                                </div>
                            </div>

                            {/* External Links */}
                            <div className="sidebar-links-group">
                                {githubLink && (
                                    <a
                                        href={githubLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn-sidebar-link"
                                    >
                                        <FaGithub /> View Source on GitHub
                                    </a>
                                )}
                                {hasLiveDemo && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn-sidebar-link accent-link"
                                    >
                                        <FaExternalLinkAlt /> Launch Live Demo
                                    </a>
                                )}
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Explore More Projects Section */}
                {relatedProjects.length > 0 && (
                    <section className="related-projects-section" data-aos="fade-up">
                        <div className="related-header">
                            <h2>More Full-Stack Projects</h2>
                            <Link to="/projects" className="explore-all-link">
                                View Full Catalog &rarr;
                            </Link>
                        </div>

                        <div className="related-grid">
                            {relatedProjects.map((rel) => (
                                <Link
                                    key={rel.id}
                                    to={`/projects/${rel.slug}`}
                                    className="related-project-card"
                                >
                                    <span className="related-category">{rel.category}</span>
                                    <h4 className="related-title">{rel.title}</h4>
                                    <p className="related-desc">{rel.shortDescription || rel.description}</p>
                                    <span className="related-cta">Read Case Study &rarr;</span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}
