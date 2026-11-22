import Contact from "../components/Contact";
import SEO from "../components/SEO";

export default function ContactPage() {
    return (
        <div style={{ paddingTop: "70px", minHeight: "85vh" }}>
            <SEO
                title="Contact — Full-Stack Web Developer"
                description="Get in touch with Sana Javed for full-stack web engineering roles, software development opportunities, and technical collaborations."
                canonical="/contact"
            />
            <Contact />
        </div>
    );
}
