import Contact from "../components/Contact";
import SEO from "../components/SEO";

export default function ContactPage() {
    return (
        <div style={{ paddingTop: "70px", minHeight: "85vh" }}>
            <SEO
                title="Contact"
                description="Get in touch with Sana Javed for frontend development roles, remote internships, freelance opportunities, and technical collaborations."
                canonical="/contact"
            />
            <Contact />
        </div>
    );
}
