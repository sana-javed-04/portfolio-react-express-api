import { useState } from "react";
import { Link } from "react-router-dom";
import {
    FaGithub,
    FaExternalLinkAlt,
    FaArrowRight,
    FaPlayCircle,
    FaBook,
    FaImages
} from "react-icons/fa";
import AdaptiveImage from "./AdaptiveImage";
import {
    normalizeProjectCategory,
    normalizeProjectLinks,
    normalizeProjectMedia
} from "../utils/projectHelpers";

export default function ProjectCard({ project }) {
    const [imageBroken, setImageBroken] = useState(false);

    const detailUrl = `/projects/${project.slug || project.id}`;
    const category = normalizeProjectCategory(project.category);
    const links = normalizeProjectLinks(project);
    const media = normalizeProjectMedia(project);

    const hasPreviewImage = Boolean(media.previewImage) && !imageBroken;
    const isVideoOnly = !hasPreviewImage && media.hasVideos;

    const screenCount = media.gallery.length;
    const videoCount = media.videos.length;

    function renderTypographyCover() {
        return (
            <div className="project-typography-cover">
                <div className="typo-cover-grid-bg" aria-hidden="true"></div>
                <div className="typo-cover-inner">
                    <div className="typo-cover-top">
                        <span className="typo-cover-tech">
                            {project.technology || project.techStack?.[0] || category}
                        </span>
                        {isVideoOnly && (
                            <span className="typo-video-badge">
                                <FaPlayCircle /> Video Demo
                            </span>
                        )}
                    </div>
                    <span className="typo-cover-title">{project.title}</span>
                    <span className="typo-cover-meta">
                        {project.status || project.projectType || category}
                    </span>
                </div>
            </div>
        );
    }

    return (
        <article className="editorial-project-card" data-aos="fade-up">
            <Link
                to={detailUrl}
                className="project-media-wrapper"
                aria-label={`View details for ${project.title}`}
            >
                {hasPreviewImage ? (
                    <div className="project-media-frame">
                        <AdaptiveImage
                            src={media.previewImage}
                            alt={`${project.title} preview`}
                            className="project-image"
                            loading="lazy"
                            showFullPageBadge
                            onFallback={() => {
                                setImageBroken(true);
                                return renderTypographyCover();
                            }}
                        />
                    </div>
                ) : (
                    renderTypographyCover()
                )}

                {/* Subtle media count indicator when multiple assets exist */}
                {(screenCount > 1 || (hasPreviewImage && videoCount > 0)) && (
                    <div className="card-media-badges">
                        {screenCount > 1 && (
                            <span className="card-media-chip">
                                <FaImages /> {screenCount} Screens
                            </span>
                        )}
                        {hasPreviewImage && videoCount > 0 && (
                            <span className="card-media-chip video-chip">
                                <FaPlayCircle /> {videoCount > 1 ? `${videoCount} Videos` : "Video"}
                            </span>
                        )}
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
                    <span className="project-category-tag">{category}</span>
                    {project.projectType && (
                        <span className="project-type-tag">{project.projectType}</span>
                    )}
                </div>

                <h3 className="project-title">
                    <Link to={detailUrl}>{project.title}</Link>
                </h3>

                {(project.shortDescription || project.description) && (
                    <p className="project-description">
                        {project.shortDescription || project.description}
                    </p>
                )}

                {Array.isArray(project.techStack) && project.techStack.length > 0 && (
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

                    {(links.live || links.github || links.video || links.docs) && (
                        <div className="project-external-links">
                            {links.live && (
                                <a
                                    href={links.live}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="icon-action-btn"
                                    aria-label={`Open live demo for ${project.title}`}
                                    title="Live Demo"
                                >
                                    <FaExternalLinkAlt />
                                </a>
                            )}

                            {links.github && (
                                <a
                                    href={links.github}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="icon-action-btn"
                                    aria-label={`View source code for ${project.title}`}
                                    title="Source Code"
                                >
                                    <FaGithub />
                                </a>
                            )}

                            {links.video && (
                                <a
                                    href={links.video}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="icon-action-btn"
                                    aria-label={`Watch video demo for ${project.title}`}
                                    title="Watch Demo"
                                >
                                    <FaPlayCircle />
                                </a>
                            )}

                            {links.docs && (
                                <a
                                    href={links.docs}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="icon-action-btn"
                                    aria-label={`Read documentation for ${project.title}`}
                                    title="Documentation"
                                >
                                    <FaBook />
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}
