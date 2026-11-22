import { useEffect } from "react";

export default function MiniProjectModal({
    project,
    onClose
}) {
    useEffect(() => {
        if (!project) return;
        document.body.style.overflow = "hidden";
        const handleEsc = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };
        window.addEventListener("keydown", handleEsc);
        return () => {
            document.body.style.overflow = "auto";
            window.removeEventListener("keydown", handleEsc);
        };
    }, [project, onClose]);

    if (!project) return null;

    return (
        <div
            className="mini-modal"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            onClick={onClose}
        >
            <div
                className="mini-modal-content"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    className="close-mini"
                    aria-label="Close modal"
                    onClick={onClose}
                >
                    &times;
                </button>

                <h2 id="miniTitle">
                    {project.title}
                </h2>

                {/* Images */}
                <div
                    id="miniImages"
                    className="mini-images"
                >
                    {project.images && project.images.map((image, index) => (
                        <img
                            key={index}
                            src={image}
                            alt={`${project.title} screenshot ${index + 1}`}
                            width="500"
                            height="350"
                            loading="lazy"
                        />
                    ))}
                </div>

                {/* Video */}
                {project.video && (
                    <video
                        controls
                        preload="metadata"
                        style={{
                            width: "100%",
                            marginTop: "20px",
                            borderRadius: "12px"
                        }}
                    >
                        <source
                            src={project.video}
                            type="video/mp4"
                        />
                        Your browser does not support video.
                    </video>
                )}

                {/* Description */}
                <p
                    id="miniDesc"
                    style={{
                        marginTop: "20px"
                    }}
                >
                    {project.details}
                </p>

                {/* GitHub */}
                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn primary-btn"
                        style={{
                            marginTop: "20px",
                            display: "inline-block"
                        }}
                    >
                        GitHub Code
                    </a>
                )}
            </div>
        </div>
    );
}
