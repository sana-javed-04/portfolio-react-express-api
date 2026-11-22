import { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";
import CustomDropdown from "../components/CustomDropdown";
import SEO from "../components/SEO";
import { getProjects } from "../api/portfolioApi";

export default function ProjectsPage() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [technology, setTechnology] = useState("All");

    useEffect(() => {
        async function loadAllProjects() {
            try {
                const data = await getProjects();
                setProjects(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        loadAllProjects();
    }, []);

    const categories = [
        "All",
        ...new Set(projects.map((project) => project.category).filter(Boolean))
    ];

    const allTechs = new Set();
    projects.forEach((p) => {
        if (p.technology) allTechs.add(p.technology);
        if (Array.isArray(p.techStack)) {
            p.techStack.forEach((t) => allTechs.add(t));
        }
    });
    const technologies = ["All", ...Array.from(allTechs)];

    const filteredProjects = projects.filter((project) => {
        const q = search.toLowerCase().trim();
        const matchesSearch =
            !q ||
            (project.title && project.title.toLowerCase().includes(q)) ||
            (project.description && project.description.toLowerCase().includes(q)) ||
            (project.shortDescription && project.shortDescription.toLowerCase().includes(q)) ||
            (project.fullDescription && project.fullDescription.toLowerCase().includes(q)) ||
            (project.projectType && project.projectType.toLowerCase().includes(q)) ||
            (Array.isArray(project.techStack) && project.techStack.some((t) => t.toLowerCase().includes(q)));

        const matchesCategory =
            category === "All" || project.category === category;

        const matchesTechnology =
            technology === "All" ||
            project.technology === technology ||
            (Array.isArray(project.techStack) && project.techStack.includes(technology));

        return matchesSearch && matchesCategory && matchesTechnology;
    });

    if (loading) {
        return (
            <section className="section" style={{ paddingTop: "130px" }}>
                <div className="container">
                    <h2 className="section-title">All Projects</h2>
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <h3>Loading Projects...</h3>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section className="section" style={{ paddingTop: "130px" }}>
                <div className="container">
                    <h2 className="section-title">{error}</h2>
                </div>
            </section>
        );
    }

    return (
        <section className="section" style={{ paddingTop: "130px" }} data-aos="fade-up">
            <SEO
                title="Projects"
                description="Browse all 20 verified web development, UI/UX design, Flutter mobile apps, Python systems, and WordPress projects built by Sana Javed."
                canonical="/projects"
            />
            <div className="container">
                <h2 className="section-title">All Projects</h2>

                <div className="project-filters">
                    <div className="serdiv">
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search projects by title, description, or tech..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="catdiv">
                        <CustomDropdown
                            label="Category"
                            options={categories}
                            value={category}
                            onChange={setCategory}
                        />

                        <CustomDropdown
                            label="Technology"
                            options={technologies}
                            value={technology}
                            onChange={setTechnology}
                        />
                    </div>
                </div>

                {filteredProjects.length === 0 ? (
                    <div className="empty-state">
                        <h2>No Projects Found</h2>
                        <p style={{ color: "var(--muted)", fontSize: "1rem", marginTop: "10px" }}>
                            Try adjusting your search query or filter selection.
                        </p>
                    </div>
                ) : (
                    <div className="projects-grid">
                        {filteredProjects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
