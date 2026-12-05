import {
    FaCode,
    FaWordpress,
    FaPalette,
    FaServer,
    FaBolt,
    FaMobileAlt,
    FaCloud,
    FaWhatsapp
} from "react-icons/fa";
import { buildWhatsAppServiceUrl } from "../api/portfolioApi";

export default function ServiceCard({ service }) {
    const icons = {
        code: <FaCode />,
        wordpress: <FaWordpress />,
        palette: <FaPalette />,
        server: <FaServer />,
        bolt: <FaBolt />,
        mobile: <FaMobileAlt />,
        cloud: <FaCloud />
    };

    const whatsappHref = buildWhatsAppServiceUrl(service.title);

    return (
        <div className="service-card" data-aos="zoom-in">
            <div className="service-icon">
                {icons[service.icon]}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <div className="service-cta-wrap">
                <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-service-whatsapp"
                    aria-label={`Discuss ${service.title} on WhatsApp`}
                >
                    <FaWhatsapp className="service-wa-icon" />
                    <span>Discuss This Service</span>
                </a>
            </div>
        </div>
    );
}
