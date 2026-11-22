import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function NotFoundPage() {
    return (
        <section className="section" style={{ paddingTop: "160px", minHeight: "80vh", textAlign: "center" }}>
            <SEO
                title="Page Not Found"
                description="The page you are looking for does not exist or has been moved."
            />
            <div className="container" style={{ maxWidth: "600px" }}>
                <h1 style={{ fontSize: "5rem", color: "var(--gold)", fontWeight: 900, marginBottom: "10px" }}>
                    404
                </h1>
                <h2 style={{ fontSize: "2rem", color: "var(--white)", marginBottom: "20px" }}>
                    Page Not Found
                </h2>
                <p style={{ color: "var(--muted)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "35px" }}>
                    The page you are looking for doesn't exist, has been removed, or is temporarily unavailable.
                </p>
                <Link to="/" className="btn primary-btn">
                    Return to Home
                </Link>
            </div>
        </section>
    );
}
