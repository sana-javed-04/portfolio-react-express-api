import { Link } from "react-router-dom";

export default function ProjectCard({
    project,
    onOpen
}) {
    const detailUrl = `/projects/${project.slug || project.id}`;
    const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl !== "#");
    const githubLink = project.githubUrl || (project.github && project.github !== "#" ? project.github : null);
    const imageSrc = project.cardImage || project.thumbnail;

    return (
        <div className="project-card" data-aos="zoom-in">
            {imageSrc ? (
                <img
                    src={imageSrc}
                    alt={project.title}
                    width="500"
                    height="350"
                    loading="lazy"
                />
            ) : (
                <div
                    style={{
                        width: "100%",
                        height: "220px",
                        background: "linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(6, 182, 212, 0.08) 100%)",
                        borderBottom: "1px solid var(--border)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "20px",
                        textAlign: "center"
                    }}
                >
                    <span style={{ fontSize: "2.2rem", marginBottom: "8px" }}>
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
                    <span style={{ color: "var(--gold)", fontWeight: 600, fontSize: "0.88rem", letterSpacing: "0.5px" }}>
                        {project.category || "Project Showcase"}
                    </span>
                </div>
            )}

            <div className="project-content">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px", gap: "8px", flexWrap: "wrap" }}>
                    <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--accent-hover)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                        {project.category}
                    </span>
                    {project.projectType && (
                        <span
                            style={{
                                fontSize: "0.72rem",
                                fontWeight: 600,
                                padding: "2px 8px",
                                borderRadius: "12px",
                                background: "rgba(255, 255, 255, 0.06)",
                                border: "1px solid var(--border)",
                                color: "var(--muted)"
                            }}
                        >
                            {project.projectType}
                        </span>
                    )}
                </div>

                <h3>
                    {project.title}
                </h3>

                <p>
                    {project.shortDescription || project.description}
                </p>

                {project.techStack && project.techStack.length > 0 && (
                    <div className="tech-stack">
                        {project.techStack.map((tech) => (
                            <span key={tech}>
                                {tech}
                            </span>
                        ))}
                    </div>
                )}

                <div className="project-buttons">
                    {onOpen ? (
                        <button
                            className="btn primary-btn"
                            onClick={() => onOpen(project)}
                            type="button"
                        >
                            View Details
                        </button>
                    ) : (
                        <Link
                            to={detailUrl}
                            className="btn primary-btn"
                        >
                            View Details
                        </Link>
                    )}

                    {hasLiveDemo && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn secondary-btn"
                        >
                            Live Demo
                        </a>
                    )}

                    {githubLink && (
                        <a
                            href={githubLink}
                            target="_blank"
                            rel="noreferrer"
                            className="btn secondary-btn"
                        >
                            GitHub
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
