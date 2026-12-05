import { useState } from "react";

/**
 * AdaptiveImage
 * Preserves original image proportions across diverse screenshot dimensions:
 * - Standard screenshots & portrait mobile screens render uncropped (`object-fit: contain`)
 *   inside a studio-toned backdrop.
 * - Ultra-tall full-page website captures (aspect ratio < 0.45, e.g. 1920x7044)
 *   anchor cleanly to the top hero viewport in fixed-height thumbnails instead of shrinking
 *   into an unreadable thin vertical strip.
 * - Gracefully falls back on load error so broken image icons never render.
 */
export default function AdaptiveImage({
    src,
    alt,
    className = "",
    loading = "lazy",
    onFallback,
    showFullPageBadge = false
}) {
    const [fitMode, setFitMode] = useState("contain");
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return onFallback ? onFallback() : null;
    }

    function handleLoad(e) {
        const img = e.currentTarget;
        if (!img.naturalWidth || !img.naturalHeight) return;
        const heightToWidth = img.naturalHeight / img.naturalWidth;
        if (heightToWidth > 2.25) {
            setFitMode("fullpage-top");
        } else {
            setFitMode("contain");
        }
    }

    function handleError() {
        setFailed(true);
    }

    return (
        <>
            <img
                src={src}
                alt={alt}
                loading={loading}
                onLoad={handleLoad}
                onError={handleError}
                className={`${className} ${
                    fitMode === "fullpage-top" ? "adaptive-img-top" : "adaptive-img-contain"
                }`.trim()}
            />
            {showFullPageBadge && fitMode === "fullpage-top" && (
                <span className="fullpage-indicator-pill">Full-Page Scroll</span>
            )}
        </>
    );
}
