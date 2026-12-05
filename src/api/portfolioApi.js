/**
 * Portfolio Data Access Layer
 * Provides asynchronous getter functions compatible with existing components,
 * reading directly from the centralized data store with zero network latency.
 */

import { portfolioData } from "../data/portfolioData.js";

export async function fetchAllData() {
    return portfolioData;
}

// ================= Profile =================
export async function getProfile() {
    return portfolioData.profile || {};
}

// ================= About =================
export async function getAbout() {
    return portfolioData.about || {};
}

// ================= Education =================
export async function getEducation() {
    return portfolioData.about?.education || [];
}

// ================= Hero Stats =================
export async function getHeroStats() {
    return portfolioData.heroStats || {};
}

// ================= Skills =================
export async function getSkills() {
    return portfolioData.skills || [];
}

// ================= GitHub Auto-Discovery Config =================
export async function getGithubDiscoveryConfig() {
    return portfolioData.githubDiscovery || {
        username: "sana-javed-04",
        enabled: true,
        excludeForks: true,
        cacheDurationMinutes: 30,
        hiddenRepos: [],
        excludedKeywords: [],
        repoOverrides: {}
    };
}

// ================= Projects =================
export async function getProjects() {
    return portfolioData.projects || [];
}

export async function getProjectBySlug(slug) {
    if (!slug) return null;
    const cleanSlug = String(slug).toLowerCase().trim();
    return portfolioData.projects.find(p =>
        (p.slug && p.slug.toLowerCase() === cleanSlug) ||
        String(p.id) === cleanSlug ||
        (Array.isArray(p.aliases) && p.aliases.some(alias => alias.toLowerCase() === cleanSlug)) ||
        p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") === cleanSlug
    ) || null;
}

// ================= Mini Projects =================
export async function getMiniProjects() {
    return portfolioData.miniProjects || [];
}

// ================= Internships =================
export async function getInternships() {
    return portfolioData.internships || [];
}

// ================= Services =================
export async function getServices() {
    return portfolioData.services || [];
}

// ================= Certificates =================
export async function getCertificates() {
    return portfolioData.certificates || [];
}

// ================= Blog =================
export async function getBlogs() {
    return portfolioData.blogs || [];
}

// ================= Testimonials =================
export async function getTestimonials() {
    return portfolioData.testimonials || [];
}

// ================= Contact =================
export async function getContact() {
    return portfolioData.contact || {};
}

export function buildWhatsAppServiceUrl(serviceTitle) {
    const base =
        portfolioData.contact?.whatsappUrl ||
        portfolioData.profile?.whatsappUrl ||
        "https://wa.me/923257790143";
    const title = serviceTitle || "Web Development";
    const message = `Hi Sana! I'm interested in your ${title} service. I'd like to discuss my project requirements, pricing and availability.`;
    return `${base}?text=${encodeURIComponent(message)}`;
}

// ================= Footer =================
export async function getFooter() {
    return portfolioData.footer || {};
}

export default portfolioData;
