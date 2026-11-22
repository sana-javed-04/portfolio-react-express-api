import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from "react-icons/fa";

export default function ProjectCard({ project }) {
    const detailUrl = `/projects/${project.slug || project.id}`;
    const hasLiveDemo = Boolean(project.liveUrl && project.liveUrl !== "#");
    const githubLink = project.githubUrl || (project.github && project.github !== "#" ? project.github : null);
    const imageSrc = project.thumbnail || project.cardImage || project.modalImage;

    return (
        <article className="editorial-project-card" data-aos="fade-up">
            <Link to={detailUrl} className="project-media-wrapper" aria-label={`View details for ${project.title}`}>
                {imageSrc ? (
                    <img
                        src={imageSrc}
                        alt={project.title}
                        width="600"
                        height="380"
                        loading="lazy"
                        className="project-image"
                    />
                ) : (
                    <div className="project-placeholder">
                        <span className="placeholder-icon">
                            {project.category === "Mobile Apps"
                                ? "📱"
                                : project.category === "Backend & Database" || project.category === "Full-Stack Web App"
                                ? "⚡"
                                : project.category === "Python & C++"
                                ? "🐍"
                                : project.category === "WordPress"
                                ? "🌐"
                                : "💻"}
                        </span>
                        <span className="placeholder-category">{project.category || "Full-Stack Project"}</span>
                    </div>
                )}
                <div className="media-overlay">
                    <span className="view-case-study-badge">
                        Read Case Study <FaArrowRight />
                    </span>
                </div>
            </Link>

            <div className="project-card-body">
                <div className="project-card-meta">
                    <span className="project-category-tag">{project.category || "Full-Stack Web"}</span>
                    {project.projectType && (
                        <span className="project-type-tag">{project.projectType}</span>
                    )}
                </div>

                <h3 className="project-title">
                    <Link to={detailUrl}>{project.title}</Link>
                </h3>

                <p className="project-description">
                    {project.shortDescription || project.description}
                </p>

                {project.techStack && project.techStack.length > 0 && (
                    <div className="project-tech-pills">
                        {project.techStack.slice(0, 5).map((tech) => (
                            <span key={tech} className="tech-pill">
                                {tech}
                            </span>
                        ))}
                        {project.techStack.length > 5 && (
                            <span className="tech-pill tech-more">
                                +{project.techStack.length - 5}
                            </span>
                        )}
                    </div>
                )}

                <div className="project-card-actions">
                    <Link to={detailUrl} className="btn-case-study">
                        Case Study <FaArrowRight />
                    </Link>

                    <div className="project-external-links">
                        {hasLiveDemo && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="icon-action-btn"
                                aria-label={`Open live demo for ${project.title}`}
                                title="Live Demo"
                            >
                                <FaExternalLinkAlt />
                            </a>
                        )}

                        {githubLink && (
                            <a
                                href={githubLink}
                                target="_blank"
                                rel="noreferrer"
                                className="icon-action-btn"
                                aria-label={`View GitHub repository for ${project.title}`}
                                title="GitHub Code"
                            >
                                <FaGithub />
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}
