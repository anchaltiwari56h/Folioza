
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getPublicPortfolioUsername } from "../../services/api";
import "./projects.css";

function Projects() {
    const { username, portfolioId } = useParams();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        const fetchPortfolio = async () => {
            try {
                const result = await getPublicPortfolioUsername(
                    username,
                    portfolioId
                );
                setData(result);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load projects."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPortfolio();
    }, [username, portfolioId]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setSelectedImage(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    if (loading) {
        return <div className="projects-loading">Loading projects...</div>;
    }

    if (error || !data) {
        return (
            <div className="projects-error">
                {error || "Portfolio not found."}
            </div>
        );
    }

    const { user, portfolio } = data;

    const projects = [...(portfolio.projects || [])].sort((a, b) => {
        const dateA = a.createdAt
            ? new Date(a.createdAt).getTime()
            : 0;

        const dateB = b.createdAt
            ? new Date(b.createdAt).getTime()
            : 0;

        return dateB - dateA;
    });

    return (
        <main className="all-projects-page">

            {/* Top Navigation */}
            <div className="projects-topbar">
                <Link
                    to={`/${username}/${portfolioId}`}
                    className="projects-back-link"
                >
                    <span>←</span> Back to Portfolio
                </Link>

                <span className="projects-owner">
                    {user.name}'s work
                </span>
            </div>

            {/* Page Heading */}
            <header className="projects-heading">
                <p className="projects-eyebrow">
                    A SELECTION OF MY WORK
                </p>

                <h1>
                    Your <span>Projects</span><i>.</i>
                </h1>

                <p className="projects-subtitle">
                    Ideas, experiments and creations brought to life.
                </p>

                <div className="projects-total">
                    {projects.length}{" "}
                    {projects.length === 1 ? "project" : "projects"}
                </div>
            </header>

            {/* Projects List */}
            {projects.length === 0 ? (
                <div className="projects-empty">
                    No projects have been added yet.
                </div>
            ) : (
                <section className="all-projects-list">

                    {projects.map((project, index) => {
                        const gallery = [
                            ...(project.images || []),
                            ...(project.image ? [project.image] : [])
                        ].filter((image, i, arr) =>
                            image && arr.indexOf(image) === i
                        );

                        return (
                            <article
                                className="project-showcase"
                                key={project._id || `${project.title}-${index}`}
                            >

                            <div className="project-heading">

                            <div className="project-heading-main">
                                <div className="project-heading-number">
                                    <span className="project-heading-line"></span>
                                    <span>SELECTED WORK</span>
                                    <span className="project-heading-count">
                                        {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                                    </span>
                                </div>

                                <h2 className="project-heading-title">
                                    {project.title}
                                    <span className="project-heading-dot">.</span>
                                </h2>

                                {project.tagline && (
                                    <p className="project-heading-tagline">
                                        {project.tagline}
                                    </p>
                                )}
                            </div>

                            {project.featured && (
                                <span className="project-heading-featured">
                                    <span>✦</span> Featured
                                </span>
                            )}

                        </div> 

                                {/* Cover Image */}
                                {gallery.length > 0 ? (
                                    <button
                                        type="button"
                                        className="project-cover project-image-button"
                                        onClick={() => setSelectedImage(gallery[0])}
                                        aria-label={`Open ${project.title} cover image`}
                                    >
                                        <img
                                            src={gallery[0]}
                                            alt={`${project.title} cover`}
                                            loading="lazy"
                                        />

                                        <span className="image-open-hint">
                                            View image ↗
                                        </span>
                                    </button>
                                ) : (
                                    <div className="project-cover-placeholder">
                                        {project.title}
                                    </div>
                                )}

                                {/* Additional Images */}
                                {gallery.length > 1 && (
                                    <div className="project-extra-images">
                                        {gallery.slice(1).map((image, i) => (
                                            <button
                                                type="button"
                                                className="project-thumbnail"
                                                key={i}
                                                onClick={() => setSelectedImage(image)}
                                                aria-label={`Open screenshot ${i + 2} of ${project.title}`}
                                            >
                                                <img
                                                    src={image}
                                                    alt={`${project.title} screenshot ${i + 2}`}
                                                    loading="lazy"
                                                />

                                                <span>View ↗</span>
                                            </button>
                                        ))}
                                    </div>
                                )}

                              <div className="project-meta-group">
                                    {project.category && (
                                        <div className="project-meta-item">
                                            <span className="project-meta-label">Category</span>
                                            <span className="project-meta-value">{project.category}</span>
                                        </div>
                                    )}

                                    {project.status && (
                                        <div className="project-meta-item">
                                            <span className="project-meta-label">Status</span>
                                            <span className="project-meta-value">{project.status}</span>
                                        </div>
                                    )}

                                    {project.featured && (
                                        <div className="project-meta-item">
                                            <span className="project-meta-label">Featured</span>
                                            <span className="project-meta-value">Yes</span>
                                        </div>
                                    )}
                                </div>
                                    {/* Description */}
                                    {project.description && (
                                        <div className="project-description">
                                            <h4>About the Project</h4>
                                            <p>{project.description}</p>
                                        </div>
                                    )}

                                    {/* Technologies */}
                                    {project.technologies?.length > 0 && (
                                        <div className="project-section">
                                            <h4>Technologies Used</h4>

                                            <div className="project-tech-list">
                                                {project.technologies.map((tech, i) => (
                                                    <span key={i}>{tech}</span>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Features */}
                                    {project.features?.length > 0 && (
                                        <div className="project-section">
                                            <h4>Key Features</h4>

                                            <div className="project-features">
                                                {project.features.map((feature, i) => (
                                                    <div
                                                        key={i}
                                                        className="project-feature"
                                                    >
                                                        <span className="feature-number">
                                                            {String(i + 1).padStart(2, "0")}
                                                        </span>

                                                        <div>
                                                            <h5>{feature.title}</h5>
                                                            <p>{feature.description}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Project Story */}
                                    <div className="project-story-grid">

                                        {project.problem && (
                                            <div className="project-story-item">
                                                <span>01 / THE PROBLEM</span>
                                                <h4>The Problem</h4>
                                                <p>{project.problem}</p>
                                            </div>
                                        )}

                                        {project.solution && (
                                            <div className="project-story-item">
                                                <span>02 / THE APPROACH</span>
                                                <h4>The Solution</h4>
                                                <p>{project.solution}</p>
                                            </div>
                                        )}

                                        {project.challenges && (
                                            <div className="project-story-item">
                                                <span>03 / THE PROCESS</span>
                                                <h4>Challenges</h4>
                                                <p>{project.challenges}</p>
                                            </div>
                                        )}

                                        {project.learning && (
                                            <div className="project-story-item">
                                                <span>04 / TAKEAWAYS</span>
                                                <h4>What I Learned</h4>
                                                <p>{project.learning}</p>
                                            </div>
                                        )}

                                    </div>

                                    {/* Duration and Team */}
                                    {(project.duration || project.teamType) && (
                                        <div className="project-meta-row">

                                            {project.duration && (
                                                <div>
                                                    <span>Duration</span>
                                                    <strong>{project.duration}</strong>
                                                </div>
                                            )}

                                            {project.teamType && (
                                                <div>
                                                    <span>Team Type</span>
                                                    <strong>{project.teamType}</strong>
                                                </div>
                                            )}

                                        </div>
                                    )}

                                    {/* Project Links */}
                                    <div className="project-actions">

                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                GitHub <span>↗</span>
                                            </a>
                                        )}

                                        {project.liveDemo && (
                                            <a
                                                href={project.liveDemo}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Live Demo <span>↗</span>
                                            </a>
                                        )}

                                        {project.videoDemo && (
                                            <a
                                                href={project.videoDemo}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Video Demo <span>↗</span>
                                            </a>
                                        )}

                                        {project.documentation && (
                                            <a
                                                href={project.documentation}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Documentation <span>↗</span>
                                            </a>
                                        )}

                                    </div>

                            </article>
                        );
                    })}

                </section>
            )}

            {/* Image Preview Modal */}
            {selectedImage && (
                <div
                    className="project-image-modal"
                    onClick={() => setSelectedImage(null)}
                    role="presentation"
                >
                    <button
                        type="button"
                        className="project-modal-close"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Close image preview"
                    >
                        ×
                    </button>

                    <img
                        src={selectedImage}
                        alt="Expanded project preview"
                        onClick={(event) => event.stopPropagation()}
                    />
                </div>
            )}

            {/* Footer */}
            <footer className="projects-footer">
                <span>Designed & created with intention.</span>

                <span>
                    © {new Date().getFullYear()} {user.name}
                </span>
            </footer>

        </main>
    );
}

export default Projects;
