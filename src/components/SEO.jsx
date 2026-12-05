import { Helmet } from "react-helmet-async";

export default function SEO({
    title,
    description,
    canonical,
    ogType = "website",
    ogImage = "/images/og-preview.png",
    schema
}) {
    const siteTitle = "Sana Javed | Full-Stack Web Developer";
    const fullTitle = title ? `${title} | Sana Javed` : siteTitle;
    const defaultDesc =
        "Full-Stack Web Developer passionate about engineering scalable, responsive web applications from database to interface with React, TypeScript, Node.js, Express, and Supabase/PostgreSQL.";
    const metaDescription = description || defaultDesc;
    const siteUrl = "https://portfolio-react-express-api.vercel.app";
    const canonicalUrl = canonical ? `${siteUrl}${canonical}` : siteUrl;
    const fullOgImage = ogImage?.startsWith("http") ? ogImage : `${siteUrl}${ogImage || "/images/og-preview.png"}`;

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={metaDescription} />
            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph / Social */}
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={fullOgImage} />
            <meta property="og:type" content={ogType} />
            <meta property="og:site_name" content="Sana Javed Portfolio" />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={metaDescription} />
            <meta name="twitter:image" content={fullOgImage} />

            {/* JSON-LD Structured Data */}
            {schema && (
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            )}
        </Helmet>
    );
}
