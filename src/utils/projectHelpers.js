/**
 * Project Normalization & Media Helpers
 * Provides unified adapters supporting both the new flexible schemas
 * (media: { cover, gallery, videos }, links: { github, live, video, docs })
 * and legacy flat fields for 100% backward compatibility.
 */

export const CATEGORY_ORDER = [
    "All Projects",
    "Full-Stack",
    "Frontend",
    "Backend",
    "Mobile Apps",
    "WordPress",
    "Academic"
];

/**
 * Normalize raw category names into clean editorial filter categories.
 */
export function normalizeProjectCategory(category) {
    if (!category) return "Frontend";
    const val = String(category).trim().toLowerCase();

    if (val === "full-stack" || val === "full-stack web app" || val === "full stack") {
        return "Full-Stack";
    }
    if (
        val === "frontend" ||
        val === "web development" ||
        val === "ui/ux design" ||
        val === "e-commerce"
    ) {
        return "Frontend";
    }
    if (val === "backend" || val === "backend & database") {
        return "Backend";
    }
    if (val === "mobile apps" || val === "mobile") {
        return "Mobile Apps";
    }
    if (val === "wordpress") {
        return "WordPress";
    }
    if (val === "academic" || val === "python & c++") {
        return "Academic";
    }
    return category;
}

/**
 * Validate a URL or local asset path (ignores empty strings and placeholder "#").
 */
export function cleanUrl(value) {
    if (!value || typeof value !== "string") return null;
    const trimmed = value.trim();
    if (!trimmed || trimmed === "#" || trimmed === "null" || trimmed === "undefined") {
        return null;
    }
    return trimmed;
}

/**
 * Normalize external project action links.
 * Returns { github, live, video, docs } with null for absent links.
 */
export function normalizeProjectLinks(project) {
    if (!project) {
        return { github: null, live: null, video: null, docs: null };
    }
    const linksObj = project.links || {};

    return {
        github: cleanUrl(linksObj.github ?? project.githubUrl ?? project.github),
        live: cleanUrl(linksObj.live ?? project.liveUrl ?? project.demo),
        video: cleanUrl(linksObj.video ?? project.demoVideoUrl),
        docs: cleanUrl(linksObj.docs ?? project.docsUrl)
    };
}

/**
 * Normalize a single gallery item (string path or { type, src, caption, description }).
 */
function normalizeGalleryItem(item, index, projectTitle) {
    if (!item) return null;
    if (typeof item === "string") {
        const src = cleanUrl(item);
        if (!src) return null;
        const isVideo = /\.(mp4|webm|ogg)$/i.test(src);
        return {
            type: isVideo ? "video" : "image",
            src,
            caption: `${projectTitle || "Project"} ${isVideo ? "Demo" : "Screenshot"} ${index + 1}`,
            description: null
        };
    }

    const src = cleanUrl(item.src || item.url);
    if (!src) return null;
    const isVideo = item.type === "video" || /\.(mp4|webm|ogg)$/i.test(src);

    return {
        type: isVideo ? "video" : "image",
        src,
        poster: cleanUrl(item.poster),
        caption: item.caption || `${projectTitle || "Project"} ${isVideo ? "Demo" : "Preview"} ${index + 1}`,
        description: item.description || null
    };
}

/**
 * Normalize a video item (string path or { src, poster, caption, description }).
 */
function normalizeVideoItem(item, index, projectTitle) {
    if (!item) return null;
    if (typeof item === "string") {
        const src = cleanUrl(item);
        if (!src) return null;
        return {
            type: "video",
            src,
            poster: null,
            caption: `${projectTitle || "Project"} Video Walkthrough${index > 0 ? ` ${index + 1}` : ""}`,
            description: null
        };
    }

    const src = cleanUrl(item.src || item.url);
    if (!src) return null;

    return {
        type: "video",
        src,
        poster: cleanUrl(item.poster),
        caption: item.caption || `${projectTitle || "Project"} Video Walkthrough${index > 0 ? ` ${index + 1}` : ""}`,
        description: item.description || null
    };
}

/**
 * Normalize project media into:
 * {
 *   cover: string | null,
 *   previewImage: string | null,   // Cover if available, else first image from gallery
 *   gallery: Array<{ type, src, poster?, caption, description }>,
 *   videos: Array<{ type: "video", src, poster?, caption, description }>,
 *   lightboxItems: Array<...>,     // Combined images + videos for lightbox navigation
 *   hasImages: boolean,
 *   hasVideos: boolean,
 *   hasAnyMedia: boolean
 * }
 */
export function normalizeProjectMedia(project) {
    if (!project) {
        return {
            cover: null,
            previewImage: null,
            gallery: [],
            videos: [],
            lightboxItems: [],
            hasImages: false,
            hasVideos: false,
            hasAnyMedia: false
        };
    }

    const mediaObj = project.media || {};
    const title = project.title || "Project";

    const cover = cleanUrl(
        mediaObj.cover !== undefined
            ? mediaObj.cover
            : (project.thumbnail ?? project.cardImage ?? project.modalImage)
    );

    const rawGallery = Array.isArray(mediaObj.gallery)
        ? mediaObj.gallery
        : (Array.isArray(project.gallery) ? project.gallery : (Array.isArray(project.images) ? project.images : []));

    const rawVideos = Array.isArray(mediaObj.videos)
        ? mediaObj.videos
        : [project.demoVideo, project.video].filter(Boolean);

    // Deduplicate gallery items by src
    const seenSrc = new Set();
    const gallery = [];
    rawGallery.forEach((entry, idx) => {
        const norm = normalizeGalleryItem(entry, idx, title);
        if (norm && !seenSrc.has(norm.src)) {
            seenSrc.add(norm.src);
            gallery.push(norm);
        }
    });

    // Deduplicate videos by src
    const seenVideoSrc = new Set();
    const videos = [];
    rawVideos.forEach((entry, idx) => {
        const norm = normalizeVideoItem(entry, idx, title);
        if (norm && !seenVideoSrc.has(norm.src)) {
            seenVideoSrc.add(norm.src);
            videos.push(norm);
        }
    });

    // Pull any video-typed gallery items into videos if not already listed
    gallery.forEach((item) => {
        if (item.type === "video" && !seenVideoSrc.has(item.src)) {
            seenVideoSrc.add(item.src);
            videos.push(item);
        }
    });

    const imageGallery = gallery.filter((g) => g.type === "image");
    const previewImage = cover || (imageGallery.length > 0 ? imageGallery[0].src : null);

    // Build lightbox list starting with cover (if not already in imageGallery), then imageGallery, then videos
    const lightboxItems = [];
    const lightboxSeen = new Set();

    if (cover) {
        const matchingInGallery = imageGallery.find((g) => g.src === cover);
        lightboxItems.push(
            matchingInGallery || {
                type: "image",
                src: cover,
                caption: `${title} — Cover Showcase`,
                description: null
            }
        );
        lightboxSeen.add(cover);
    }

    imageGallery.forEach((item) => {
        if (!lightboxSeen.has(item.src)) {
            lightboxSeen.add(item.src);
            lightboxItems.push(item);
        }
    });

    videos.forEach((vid) => {
        if (!lightboxSeen.has(vid.src)) {
            lightboxSeen.add(vid.src);
            lightboxItems.push(vid);
        }
    });

    return {
        cover,
        previewImage,
        gallery: imageGallery,
        videos,
        lightboxItems,
        hasImages: Boolean(previewImage || imageGallery.length > 0),
        hasVideos: videos.length > 0,
        hasAnyMedia: Boolean(previewImage || imageGallery.length > 0 || videos.length > 0)
    };
}

/**
 * Extract repository owner/name slug from a GitHub URL for matching/overrides.
 */
export function extractGitHubRepoName(url) {
    if (!url || typeof url !== "string") return null;
    const match = url.trim().match(/github\.com\/[^/]+\/([^/?#]+)/i);
    if (!match) return null;
    return match[1].replace(/\.git$/i, "").toLowerCase();
}
