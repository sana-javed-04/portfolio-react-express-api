import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import SEO from "../components/SEO";
import { getProjectBySlug } from "../api/portfolioApi";

export default function ProjectDetailPage() {
    const { slug } = useParams();
    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadProject() {
            setLoading(true);
            try {
                const found = await getProjectBySlug(slug);
                setProject(found);
            } finally {
                setLoading(false);
            }
        }
        loadProject();
    }, [slug]);

    if (loading) {
        return (
            <section className="section" style={{ paddingTop: "140px", minHeight: "80vh" }}>
                <div className="container">
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <h3>Loading Project Details...</h3>
                    </div>
                </div>
            </section>
        );
    }

    if (!project) {
        return (
            <section className="section" style={{ paddingTop: "140px", minHeight: "80vh" }}>
                <div className="container" style={{ textAlign: "center", maxWidth: "600px" }}>
                    <h2 className="section-title" style={{ marginBottom: "20px" }}>Project Not Found</h2>
                    <p style={{ color: "var(--muted)", fontSize: "1.1rem", marginBottom: "30px" }}>
                        The project you are looking for does not exist or may have been moved.
                    </p>
                    <Link to="/projects" className="btn primary-btn">
                        &larr; Back to All Projects
                    </Link>
                </div>
            </section>
        );
    }

    const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl !== "#");
    const githubLink = project.githubUrl || (project.github && project.github !== "#" ? project.github : null);
    const videoSrc = project.demoVideo || project.video;
    const coverImage = project.modalImage || project.cardImage || project.thumbnail;
    const gallery = project.gallery || project.images || [];

    const hasArchitectureSpecs = Boolean(
        project.frontend || project.backend || project.database || project.dataset
    );

    const projectDescription = project.fullDescription || project.details || project.description;

    const projectSchema = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        name: project.title,
        description: project.shortDescription || project.description,
        author: {
            "@type": "Person",
            name: "Sana Javed"
        },
        url: `https://portfolio-react-express-api.vercel.app/projects/${project.slug}`,
        keywords: (project.techStack || []).join(", ")
    };

    return (
        <section className="section" style={{ paddingTop: "130px", minHeight: "85vh" }} data-aos="fade-up">
            <SEO
                title={project.title}
                description={project.shortDescription || project.description}
                canonical={`/projects/${project.slug}`}
                ogImage={coverImage || "/images/og-preview.png"}
                ogType="article"
                schema={projectSchema}
            />

            <div className="container" style={{ maxWidth: "900px" }}>
                <div style={{ marginBottom: "25px" }}>
                    <Link to="/projects" className="btn secondary-btn" style={{ display: "inline-block" }}>
                        &larr; Back to All Projects
                    </Link>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "15px", marginBottom: "20px" }}>
                    <h1 style={{ fontSize: "2.4rem", fontWeight: 800, color: "var(--white)", margin: 0 }}>
                        {project.title}
                    </h1>

                    <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
                        {project.category && (
                            <span className="skill-level advanced" style={{ margin: 0 }}>
                                {project.category}
                            </span>
                        )}
                        {project.projectType && (
                            <span className="skill-level intermediate" style={{ margin: 0 }}>
                                {project.projectType}
                            </span>
                        )}
                        {project.status && (
                            <span className="skill-level beginner" style={{ margin: 0 }}>
                                {project.status}
                            </span>
                        )}
                    </div>
                </div>

                {project.shortDescription && (
                    <p style={{ color: "var(--muted)", fontSize: "1.12rem", lineHeight: 1.8, marginBottom: "30px" }}>
                        {project.shortDescription}
                    </p>
                )}

                {/* Video Demonstration (if available) */}
                {videoSrc && (
                    <div style={{ marginBottom: "35px" }}>
                        <h3 style={{ color: "var(--white)", fontSize: "1.3rem", marginBottom: "15px" }}>
                            Project Demonstration
                        </h3>
                        <video
                            controls
                            preload="metadata"
                            width="100%"
                            style={{
                                borderRadius: "16px",
                                border: "1px solid var(--border)",
                                background: "#000",
                                maxHeight: "500px",
                                display: "block"
                            }}
                        >
                            <source src={videoSrc} type="video/mp4" />
                            Your browser does not support video playback.
                        </video>
                    </div>
                )}

                {/* Main Cover Screenshot (if no video) */}
                {!videoSrc && coverImage && (
                    <div style={{ marginBottom: "35px" }}>
                        <img
                            src={coverImage}
                            alt={project.title}
                            style={{
                                width: "100%",
                                borderRadius: "16px",
                                border: "1px solid var(--border)",
                                maxHeight: "520px",
                                objectFit: "cover"
                            }}
                        />
                    </div>
                )}

                {/* Optional Fallback Header Card when media is absent */}
                {!videoSrc && !coverImage && (
                    <div
                        className="service-card"
                        style={{
                            padding: "35px 25px",
                            textAlign: "center",
                            marginBottom: "35px",
                            background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(6, 182, 212, 0.05) 100%)"
                        }}
                    >
                        <span style={{ fontSize: "2.6rem", display: "block", marginBottom: "10px" }}>
                            {project.category === "Mobile Apps"
                                ? "📱"
                                : project.category === "Backend & Database"
                                ? "🗄️"
                                : project.category === "Python & C++"
                                ? "🐍"
                                : project.category === "WordPress"
                                ? "🌐"
                                : "💻"}
                        </span>
                        <h3 style={{ color: "var(--white)", margin: "0 0 6px 0", fontSize: "1.3rem" }}>
                            {project.title}
                        </h3>
                        <p style={{ color: "var(--gold)", margin: 0, fontSize: "0.95rem", fontWeight: 600 }}>
                            {project.category} Project
                        </p>
                    </div>
                )}

                {/* Additional Gallery Screenshots (if available) */}
                {gallery.length > 1 && (
                    <div style={{ marginBottom: "35px" }}>
                        <h3 style={{ color: "var(--white)", fontSize: "1.3rem", marginBottom: "15px" }}>
                            Screenshots Gallery
                        </h3>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
                            {gallery.map((imgUrl, idx) => (
                                <img
                                    key={idx}
                                    src={imgUrl}
                                    alt={`${project.title} screenshot ${idx + 1}`}
                                    style={{
                                        width: "100%",
                                        height: "190px",
                                        objectFit: "cover",
                                        borderRadius: "12px",
                                        border: "1px solid var(--border)"
                                    }}
                                    loading="lazy"
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* Tech Stack Pills */}
                {project.techStack && project.techStack.length > 0 && (
                    <div style={{ marginBottom: "35px" }}>
                        <h3 style={{ color: "var(--white)", fontSize: "1.3rem", marginBottom: "12px" }}>
                            Technologies Used
                        </h3>
                        <div className="tech-stack">
                            {project.techStack.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Architecture & Specs (hidden if not available) */}
                {hasArchitectureSpecs && (
                    <div className="about-card" style={{ marginBottom: "35px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px" }}>
                        {project.frontend && (
                            <div className="info-row">
                                <span>Frontend</span>
                                <strong>{project.frontend}</strong>
                            </div>
                        )}
                        {project.backend && (
                            <div className="info-row">
                                <span>Backend</span>
                                <strong>{project.backend}</strong>
                            </div>
                        )}
                        {project.database && (
                            <div className="info-row">
                                <span>Database</span>
                                <strong>{project.database}</strong>
                            </div>
                        )}
                        {project.dataset && (
                            <div className="info-row">
                                <span>Dataset</span>
                                <strong>{project.dataset}</strong>
                            </div>
                        )}
                    </div>
                )}

                {/* Detailed Description */}
                {projectDescription && (
                    <div style={{ marginBottom: "35px" }}>
                        <h3 style={{ color: "var(--white)", fontSize: "1.3rem", marginBottom: "12px" }}>
                            About the Project
                        </h3>
                        <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "1.05rem" }}>
                            {projectDescription}
                        </p>
                    </div>
                )}

                {/* Key Features (hidden if not available) */}
                {project.features && project.features.length > 0 && (
                    <div style={{ marginBottom: "40px" }}>
                        <h3 style={{ color: "var(--white)", fontSize: "1.3rem", marginBottom: "12px" }}>
                            Key Features & Capabilities
                        </h3>
                        <ul style={{ paddingLeft: "22px", color: "var(--muted)", lineHeight: 1.8, fontSize: "1.02rem" }}>
                            {project.features.map((feature, i) => (
                                <li key={i} style={{ marginBottom: "6px" }}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Action Links */}
                <div className="hero-buttons" style={{ borderTop: "1px solid var(--border)", paddingTop: "30px", marginTop: "30px" }}>
                    {hasLiveDemo && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn primary-btn"
                        >
                            Visit Live Website &rarr;
                        </a>
                    )}

                    {githubLink && (
                        <a
                            href={githubLink}
                            target="_blank"
                            rel="noreferrer"
                            className="btn secondary-btn"
                        >
                            View GitHub Code
                        </a>
                    )}

                    <Link to="/projects" className="btn secondary-btn">
                        All Projects
                    </Link>
                </div>
            </div>
        </section>
    );
}
