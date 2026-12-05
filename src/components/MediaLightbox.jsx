import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaTimes, FaPlay } from "react-icons/fa";

/**
 * Keyboard-accessible Media Lightbox supporting images (including scrollable
 * full-page captures at 100% natural proportions) and HTML5 videos with captions.
 */
export default function MediaLightbox({
    items = [],
    activeIndex = null,
    onClose,
    onSelectIndex
}) {
    const [isFullPageTall, setIsFullPageTall] = useState(false);

    const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
    const currentItem = isOpen ? items[activeIndex] : null;

    useEffect(() => {
        if (!isOpen) return;

        document.body.style.overflow = "hidden";

        function handleKeyDown(e) {
            if (e.key === "Escape") {
                onClose();
            } else if (e.key === "ArrowRight" && items.length > 1) {
                onSelectIndex((activeIndex + 1) % items.length);
            } else if (e.key === "ArrowLeft" && items.length > 1) {
                onSelectIndex((activeIndex - 1 + items.length) % items.length);
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

    if (!isOpen || !currentItem) return null;

    function handleImageLoad(e) {
        const img = e.currentTarget;
        if (img.naturalWidth && img.naturalHeight) {
            setIsFullPageTall(img.naturalHeight / img.naturalWidth > 2.25);
        } else {
            setIsFullPageTall(false);
        }
    }

    return (
        <div
            className="media-lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.caption || "Project media viewer"}
            onClick={onClose}
        >
            <div
                className="media-lightbox-container"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Top Header */}
                <div className="lightbox-header-bar">
                    <div className="lightbox-title-meta">
                        <span className="lightbox-counter">
                            {activeIndex + 1} / {items.length}
                        </span>
                        {currentItem.caption && (
                            <span className="lightbox-caption-title">{currentItem.caption}</span>
                        )}
                        {currentItem.type === "image" && isFullPageTall && (
                            <span className="lightbox-scroll-hint">Scrollable Full Page</span>
                        )}
                    </div>

                    <button
                        type="button"
                        className="lightbox-close-btn"
                        aria-label="Close media lightbox"
                        onClick={onClose}
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* Stage Area */}
                <div className="lightbox-stage">
                    {items.length > 1 && (
                        <button
                            type="button"
                            className="lightbox-nav-btn prev-btn"
                            aria-label="Previous media item"
                            onClick={() =>
                                onSelectIndex((activeIndex - 1 + items.length) % items.length)
                            }
                        >
                            <FaChevronLeft />
                        </button>
                    )}

                    <div
                        className={`lightbox-media-viewport ${
                            isFullPageTall && currentItem.type === "image" ? "is-tall-scroll" : ""
                        }`}
                    >
                        {currentItem.type === "video" ? (
                            <video
                                key={currentItem.src}
                                src={currentItem.src}
                                poster={currentItem.poster || undefined}
                                controls
                                autoPlay
                                playsInline
                                className="lightbox-video-el"
                            />
                        ) : (
                            <img
                                key={currentItem.src}
                                src={currentItem.src}
                                alt={currentItem.caption || "Project screenshot"}
                                onLoad={handleImageLoad}
                                className={
                                    isFullPageTall
                                        ? "lightbox-image-tall"
                                        : "lightbox-image-contain"
                                }
                            />
                        )}
                    </div>

                    {items.length > 1 && (
                        <button
                            type="button"
                            className="lightbox-nav-btn next-btn"
                            aria-label="Next media item"
                            onClick={() => onSelectIndex((activeIndex + 1) % items.length)}
                        >
                            <FaChevronRight />
                        </button>
                    )}
                </div>

                {/* Optional Description + Thumbnail Strip */}
                {(currentItem.description || items.length > 1) && (
                    <div className="lightbox-footer-bar">
                        {currentItem.description && (
                            <p className="lightbox-description">{currentItem.description}</p>
                        )}

                        {items.length > 1 && (
                            <div className="lightbox-thumbs-strip" role="tablist" aria-label="Gallery thumbnails">
                                {items.map((item, idx) => (
                                    <button
                                        key={`${item.src}-${idx}`}
                                        type="button"
                                        role="tab"
                                        aria-selected={idx === activeIndex}
                                        aria-label={item.caption || `Media ${idx + 1}`}
                                        className={`lightbox-thumb-btn ${
                                            idx === activeIndex ? "active-thumb" : ""
                                        }`}
                                        onClick={() => onSelectIndex(idx)}
                                    >
                                        {item.type === "video" ? (
                                            <span className="thumb-video-badge">
                                                <FaPlay />
                                            </span>
                                        ) : (
                                            <img src={item.src} alt="" loading="lazy" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
