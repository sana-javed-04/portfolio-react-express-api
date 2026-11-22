import Certificates from "../components/Certificates";
import SEO from "../components/SEO";

export default function CertificatesPage() {
    return (
        <div style={{ paddingTop: "70px", minHeight: "85vh" }}>
            <SEO
                title="Certificates & Credentials"
                description="Professional certifications and credentials in full-stack engineering, programming, and web development earned by Sana Javed."
                canonical="/certificates"
            />
            <Certificates />
        </div>
    );
}
