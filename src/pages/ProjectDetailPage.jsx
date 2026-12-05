import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaArrowLeft,
    FaCheck,
    FaServer,
    FaDatabase,
    FaLayerGroup,
    FaCodeBranch,
    FaPlayCircle,
    FaBook,
    FaExpandAlt
} from "react-icons/fa";
import SEO from "../components/SEO";
import AdaptiveImage from "../components/AdaptiveImage";
import MediaLightbox from "../components/MediaLightbox";
import { getProjectBySlug, getProjects } from "../api/portfolioApi";
import {
    normalizeProjectCategory,
    normalizeProjectLinks,
    normalizeProjectMedia
} from "../utils/projectHelpers";

export default function ProjectDetailPage() {
    const { slug } = useParams();
    const [project, setProject] = useState(null);
    const [allProjects, setAllProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [lightboxIndex, setLightboxIndex] = useState(null);

    useEffect(() => {
        async function loadProjectData() {
            setLoading(true);
            setLightboxIndex(null);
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

    const category = normalizeProjectCategory(project.category);
    const links = normalizeProjectLinks(project);
    const media = normalizeProjectMedia(project);

    const projectDescription =
        project.fullDescription || project.details || project.description || null;

    const frontendLayer = project.frontendArchitecture || project.frontend || null;
    const backendLayer = project.backendArchitecture || project.backend || null;
    const databaseLayer = project.databaseIntegration || project.database || null;
    const apiLayer = project.apiFunctionality || null;

    const hasArchitectureDetails = Boolean(
        frontendLayer || backendLayer || databaseLayer || apiLayer
    );

    const hasHeroImage = Boolean(media.previewImage);
    const isVideoHero = !hasHeroImage && media.videos.length > 0;
    const primaryVideo = isVideoHero ? media.videos[0] : null;

    // Show gallery section if there are multiple screenshots OR a single gallery image distinct from cover
    const showGallerySection =
        media.gallery.length > 1 ||
        (media.gallery.length === 1 && media.gallery[0].src !== media.cover);

    // Show videos section if videos exist AND aren't already the sole video rendered in hero
    const remainingVideos = isVideoHero ? media.videos.slice(1) : media.videos;
    const showVideosSection = remainingVideos.length > 0;

    const relatedProjects = allProjects
        .filter(
            (p) =>
                p.slug !== project.slug &&
                (normalizeProjectCategory(p.category) === category || p.featured)
        )
        .slice(0, 3);

    const projectSchema = {
        "@context": "https://schema.org",
        "@type": "SoftwareSourceCode",
        name: project.title,
        description: project.shortDescription || projectDescription || project.title,
        author: {
            "@type": "Person",
            name: "Sana Javed",
            jobTitle: "Full-Stack Web Developer"
        },
        url: `https://portfolio-react-express-api.vercel.app/projects/${project.slug}`,
        programmingLanguage: (project.techStack || []).join(", ")
    };

    function openLightboxBySrc(src) {
        const idx = media.lightboxItems.findIndex((item) => item.src === src);
        setLightboxIndex(idx >= 0 ? idx : 0);
    }

    return (
        <main className="editorial-case-study-page" id="main-content">
            <SEO
                title={`${project.title} — Case Study`}
                description={project.shortDescription || projectDescription}
                canonical={`/projects/${project.slug}`}
                ogImage={media.previewImage || "/images/og-preview.png"}
                ogType="article"
                schema={projectSchema}
            />

            <div className="container case-study-container">
                {/* Breadcrumb Back Navigation */}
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
                        <span className="meta-pill category-pill">{category}</span>
                        {project.projectType && (
                            <span className="meta-pill type-pill">{project.projectType}</span>
                        )}
                        {project.status && (
                            <span className="meta-pill status-pill">{project.status}</span>
                        )}
                    </div>

                    <h1 className="case-study-title">{project.title}</h1>

                    {project.shortDescription && (
                        <p className="case-study-subtitle">{project.shortDescription}</p>
                    )}

                    {/* Strictly Optional Action Links Bar */}
                    {(links.live || links.github || links.video || links.docs) && (
                        <div className="case-study-action-bar">
                            {links.live && (
                                <a
                                    href={links.live}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-case-action primary-action"
                                >
                                    <span>Live Demo</span>
                                    <FaExternalLinkAlt />
                                </a>
                            )}

                            {links.github && (
                                <a
                                    href={links.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-case-action secondary-action"
                                >
                                    <FaGithub />
                                    <span>Source Code</span>
                                </a>
                            )}

                            {links.video && (
                                <a
                                    href={links.video}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-case-action secondary-action"
                                >
                                    <FaPlayCircle />
                                    <span>Watch Demo</span>
                                </a>
                            )}

                            {links.docs && (
                                <a
                                    href={links.docs}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn-case-action secondary-action"
                                >
                                    <FaBook />
                                    <span>Documentation</span>
                                </a>
                            )}
                        </div>
                    )}
                </header>

                {/* Primary Media Showcase (rendered ONLY when cover/preview image or primary video exists) */}
                {(hasHeroImage || primaryVideo) && (
                    <section className="case-study-hero-media" data-aos="fade-up">
                        {hasHeroImage ? (
                            <button
                                type="button"
                                className="cover-image-frame interactive-cover-btn"
                                onClick={() => openLightboxBySrc(media.previewImage)}
                                aria-label={`Inspect ${project.title} showcase in full lightbox`}
                            >
                                <AdaptiveImage
                                    src={media.previewImage}
                                    alt={`${project.title} primary showcase`}
                                    className="showcase-cover-image"
                                    loading="eager"
                                    showFullPageBadge
                                />
                                <span className="expand-media-badge">
                                    <FaExpandAlt /> View Full Size
                                </span>
                            </button>
                        ) : primaryVideo ? (
                            <div className="video-player-frame">
                                <video
                                    controls
                                    preload="metadata"
                                    playsInline
                                    poster={primaryVideo.poster || undefined}
                                    className="showcase-video"
                                >
                                    <source src={primaryVideo.src} type="video/mp4" />
                                    Your browser does not support video playback.
                                </video>
                                {(primaryVideo.caption || primaryVideo.description) && (
                                    <div className="media-caption-bar">
                                        {primaryVideo.caption && <strong>{primaryVideo.caption}</strong>}
                                        {primaryVideo.description && <p>{primaryVideo.description}</p>}
                                    </div>
                                )}
                            </div>
                        ) : null}
                    </section>
                )}

                {/* Two-Column Case Study Body */}
                <div className="case-study-body-grid">
                    {/* Left Column: Strictly Conditional Narrative & Media Sections */}
                    <div className="case-study-narrative">
                        {projectDescription && (
                            <section className="narrative-section">
                                <h2 className="section-heading">Project Overview</h2>
                                <p className="narrative-paragraph">{projectDescription}</p>
                            </section>
                        )}

                        {project.problemStatement && (
                            <section className="narrative-section problem-box">
                                <div className="section-label-tag">THE PROBLEM</div>
                                <h2 className="section-heading">Problem Statement</h2>
                                <p className="narrative-paragraph">{project.problemStatement}</p>
                            </section>
                        )}

                        {project.solution && (
                            <section className="narrative-section solution-box">
                                <div className="section-label-tag">THE ENGINEERING SOLUTION</div>
                                <h2 className="section-heading">Solution</h2>
                                <p className="narrative-paragraph">{project.solution}</p>
                            </section>
                        )}

                        {Array.isArray(project.features) && project.features.length > 0 && (
                            <section className="narrative-section">
                                <h2 className="section-heading">Key Features</h2>
                                <ul className="features-checklist">
                                    {project.features.map((feature, idx) => (
                                        <li key={idx} className="feature-item">
                                            <span className="check-bullet">
                                                <FaCheck />
                                            </span>
                                            <span className="feature-text">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {project.developmentChallenges && (
                            <section className="narrative-section challenges-box">
                                <h2 className="section-heading">Challenges &amp; Solutions</h2>
                                <p className="narrative-paragraph">{project.developmentChallenges}</p>
                            </section>
                        )}

                        {/* Interactive Screenshots Gallery */}
                        {showGallerySection && (
                            <section className="narrative-section">
                                <div className="gallery-section-header">
                                    <h2 className="section-heading">Screenshots Gallery</h2>
                                    <span className="gallery-count-label">
                                        Click any image to inspect full size
                                    </span>
                                </div>
                                <div className="case-gallery-grid">
                                    {media.gallery.map((item, idx) => (
                                        <button
                                            key={`${item.src}-${idx}`}
                                            type="button"
                                            className="gallery-item-frame"
                                            onClick={() => openLightboxBySrc(item.src)}
                                            aria-label={`Open ${item.caption} in lightbox`}
                                        >
                                            <div className="gallery-thumb-stage">
                                                <AdaptiveImage
                                                    src={item.src}
                                                    alt={item.caption}
                                                    loading="lazy"
                                                    className="gallery-thumbnail"
                                                    showFullPageBadge
                                                />
                                            </div>
                                            {(item.caption || item.description) && (
                                                <div className="gallery-item-caption">
                                                    {item.caption && <strong>{item.caption}</strong>}
                                                    {item.description && <span>{item.description}</span>}
                                                </div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Video Demonstrations Section */}
                        {showVideosSection && (
                            <section className="narrative-section">
                                <h2 className="section-heading">
                                    {remainingVideos.length > 1
                                        ? "Video Demonstrations"
                                        : "Video Demonstration"}
                                </h2>
                                <div className="case-videos-stack">
                                    {remainingVideos.map((vid, idx) => (
                                        <div key={`${vid.src}-${idx}`} className="video-player-frame">
                                            <video
                                                controls
                                                preload="metadata"
                                                playsInline
                                                poster={vid.poster || undefined}
                                                className="showcase-video"
                                            >
                                                <source src={vid.src} type="video/mp4" />
                                                Your browser does not support video playback.
                                            </video>
                                            {(vid.caption || vid.description) && (
                                                <div className="media-caption-bar">
                                                    {vid.caption && <strong>{vid.caption}</strong>}
                                                    {vid.description && <p>{vid.description}</p>}
                                                </div>
                                            )}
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

                            {Array.isArray(project.techStack) && project.techStack.length > 0 && (
                                <div className="spec-group">
                                    <span className="spec-label">TECHNOLOGY STACK</span>
                                    <div className="spec-pills-list">
                                        {project.techStack.map((tech) => (
                                            <span key={tech} className="spec-pill">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {hasArchitectureDetails && (
                                <div className="spec-group architecture-details">
                                    <span className="spec-label">ARCHITECTURE &amp; LAYERS</span>

                                    {frontendLayer && (
                                        <div className="arch-row">
                                            <div className="arch-header">
                                                <FaLayerGroup className="arch-icon" />
                                                <strong>Frontend</strong>
                                            </div>
                                            <p>{frontendLayer}</p>
                                        </div>
                                    )}

                                    {backendLayer && (
                                        <div className="arch-row">
                                            <div className="arch-header">
                                                <FaServer className="arch-icon" />
                                                <strong>Backend</strong>
                                            </div>
                                            <p>{backendLayer}</p>
                                        </div>
                                    )}

                                    {databaseLayer && (
                                        <div className="arch-row">
                                            <div className="arch-header">
                                                <FaDatabase className="arch-icon" />
                                                <strong>Database Design</strong>
                                            </div>
                                            <p>{databaseLayer}</p>
                                        </div>
                                    )}

                                    {apiLayer && (
                                        <div className="arch-row">
                                            <div className="arch-header">
                                                <FaCodeBranch className="arch-icon" />
                                                <strong>API &amp; Integrations</strong>
                                            </div>
                                            <p>{apiLayer}</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Project Metadata */}
                            <div className="spec-group metadata-rows">
                                <div className="meta-info-row">
                                    <span>Category:</span>
                                    <strong>{category}</strong>
                                </div>
                                {project.projectType && (
                                    <div className="meta-info-row">
                                        <span>Type:</span>
                                        <strong>{project.projectType}</strong>
                                    </div>
                                )}
                                {project.status && (
                                    <div className="meta-info-row">
                                        <span>Status:</span>
                                        <strong>{project.status}</strong>
                                    </div>
                                )}
                            </div>

                            {/* Sidebar Optional Links */}
                            {(links.github || links.live || links.video || links.docs) && (
                                <div className="sidebar-links-group">
                                    {links.live && (
                                        <a
                                            href={links.live}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn-sidebar-link accent-link"
                                        >
                                            <FaExternalLinkAlt /> Live Demo
                                        </a>
                                    )}
                                    {links.github && (
                                        <a
                                            href={links.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn-sidebar-link"
                                        >
                                            <FaGithub /> Source Code
                                        </a>
                                    )}
                                    {links.video && (
                                        <a
                                            href={links.video}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn-sidebar-link"
                                        >
                                            <FaPlayCircle /> Watch Demo
                                        </a>
                                    )}
                                    {links.docs && (
                                        <a
                                            href={links.docs}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="btn-sidebar-link"
                                        >
                                            <FaBook /> Documentation
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </aside>
                </div>

                {/* Related Projects */}
                {relatedProjects.length > 0 && (
                    <section className="related-projects-section" data-aos="fade-up">
                        <div className="related-header">
                            <h2>More Portfolio Projects</h2>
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
                                    <span className="related-category">
                                        {normalizeProjectCategory(rel.category)}
                                    </span>
                                    <h4 className="related-title">{rel.title}</h4>
                                    <p className="related-desc">
                                        {rel.shortDescription || rel.description}
                                    </p>
                                    <span className="related-cta">Read Case Study &rarr;</span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Keyboard-Accessible Media Lightbox */}
            <MediaLightbox
                items={media.lightboxItems}
                activeIndex={lightboxIndex}
                onClose={() => setLightboxIndex(null)}
                onSelectIndex={setLightboxIndex}
            />
        </main>
    );
}
