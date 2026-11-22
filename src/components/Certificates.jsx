import { useEffect, useState } from "react";
import { getCertificates } from "../api/portfolioApi";

export default function Certificates() {
    const [certificates, setCertificates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCert, setSelectedCert] = useState(null);

    useEffect(() => {
        async function loadCertificates() {
            try {
                const data = await getCertificates();
                setCertificates(data);
            } finally {
                setLoading(false);
            }
        }
        loadCertificates();
    }, []);

    useEffect(() => {
        function handleEsc(e) {
            if (e.key === "Escape") {
                setSelectedCert(null);
            }
        }
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    if (loading) {
        return (
            <section className="section">
                <div className="container">
                    <h2 className="section-title">Professional Certifications</h2>
                </div>
            </section>
        );
    }

    return (
        <section id="certificates" className="section" data-aos="fade-up">
            <div className="container">
                <h2 className="section-title">Professional Certifications</h2>

                <div className="certificate-slider" data-aos="zoom-in">
                    {certificates.map((certificate) => (
                        <img
                            key={certificate.id}
                            src={certificate.image}
                            alt={certificate.title || "Certificate"}
                            width="500"
                            height="350"
                            loading="lazy"
                            onClick={() => setSelectedCert(certificate)}
                        />
                    ))}
                </div>
            </div>

            {selectedCert && (
                <div
                    className="certificate-modal"
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedCert.title || "Certificate Details"}
                    onClick={() => setSelectedCert(null)}
                >
                    <div
                        className="certificate-modal-content"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="close-certificate"
                            aria-label="Close certificate dialog"
                            onClick={() => setSelectedCert(null)}
                        >
                            &times;
                        </button>

                        <img
                            src={selectedCert.image || selectedCert}
                            width="500"
                            height="350"
                            alt={selectedCert.title || "Certificate"}
                        />

                        {selectedCert.title && (
                            <div style={{ marginTop: "16px", textAlign: "center" }}>
                                <h3 style={{ color: "var(--white)", margin: "0 0 6px 0", fontSize: "1.2rem" }}>
                                    {selectedCert.title}
                                </h3>
                                {selectedCert.issuer && (
                                    <p style={{ color: "var(--gold)", margin: "0 0 4px 0", fontSize: "0.95rem", fontWeight: 600 }}>
                                        {selectedCert.issuer}
                                    </p>
                                )}
                                {selectedCert.issueDate && (
                                    <p style={{ color: "var(--muted)", margin: "0 0 10px 0", fontSize: "0.85rem" }}>
                                        Issued: {selectedCert.issueDate}
                                    </p>
                                )}
                                {selectedCert.credentialUrl && (
                                    <a
                                        href={selectedCert.credentialUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn primary-btn"
                                        style={{ display: "inline-block", padding: "6px 16px", fontSize: "0.85rem", marginTop: "6px" }}
                                    >
                                        Verify Credential &rarr;
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
}
