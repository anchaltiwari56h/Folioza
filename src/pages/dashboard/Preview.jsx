
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { getPortfolio, updatePortfolio } from "../../services/api";
import "./preview.css";

function Preview() {
    const navigate = useNavigate();
    const location = useLocation();

    const portfolioId = location.state?.portfolioId;

    const [portfolio, setPortfolio] = useState(null);
    const [loading, setLoading] = useState(true);
    const [publish, setPublish] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPortfolio = async () => {
            if (!portfolioId) {
                setError("Portfolio ID not found");
                setLoading(false);
                return;
            }

            try {
                const data = await getPortfolio(portfolioId);
                setPortfolio(data.portfolio);
            } catch (error) {
                console.error("Preview error:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchPortfolio();
    }, [portfolioId]);

    const handlePublish = async () => {
        if (!portfolioId) {
            setError("Portfolio ID is missing");
            return;
        }

        try {
            setPublish(true);
            setError("");

            const data = await updatePortfolio(portfolioId, {
                ...portfolio,
                isPublic: true,
            });

            const publishedPortfolio = data.portfolio;

            const username =
                publishedPortfolio.user?.username ||
                JSON.parse(localStorage.getItem("user") || "null")?.username;

            if (!username) {
                setError("Username not found");
                return;
            }

            navigate(`/${username}/${publishedPortfolio._id}`);
        } catch (error) {
            console.error("Publish error:", error);
            setError(error.message);
        } finally {
            setPublish(false);
        }
    };

    if (loading) {
        return (
            <main className="preview-loading">
                <div className="preview-loader"></div>
                <p>Preparing your portfolio...</p>
            </main>
        );
    }

    if (error || !portfolio) {
        return (
            <main className="preview-error-page">
                <div className="preview-error-card">
                    <span>OOPS!</span>
                    <h2>Something went wrong.</h2>
                    <p>{error || "No portfolio found."}</p>
                    <button onClick={() => navigate("/builder")}>
                        Back to builder ↗
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className={`portfolio-preview-page preview-theme-${portfolio.theme || "developer"}`}>

            <nav className="preview-navbar">
                <div className="preview-logo">
                    FOLIOZA
                </div>

                <div className="preview-nav-right">
                    <span className="preview-status">
                        <span></span> LIVE PREVIEW
                    </span>

                    <button
                        className="preview-back-button"
                        onClick={() => navigate("/builder", {
                            state: { portfolioId: portfolio._id },
                        })}
                    >
                        ← Edit portfolio
                    </button>
                </div>
            </nav>

            <section className="preview-hero">
                <div className="preview-hero-content">
                    <span className="preview-eyebrow">
                        PORTFOLIO PRESENTATION
                    </span>

                    <h1>{portfolio.title || "Your Name"}</h1>

                    <h2>{portfolio.headline || "Your professional headline"}</h2>

                    <p>
                        {portfolio.about || "Your introduction will appear here."}
                    </p>

                    <div className="preview-hero-actions">
                        <button
                            onClick={() => navigate("/builder", {
                                state: { portfolioId: portfolio._id },
                            })}
                        >
                            Edit your story ↗
                        </button>
                    </div>
                </div>

                <div className="preview-hero-decoration">
                    <span className="preview-decoration-circle"></span>
                    <span className="preview-decoration-text">MY<br />WORK.</span>
                </div>
            </section>

            <section className="preview-content-section">
                <div className="preview-section-heading">
                    <span>01 / EXPERTISE</span>
                    <h2>Things I work with.</h2>
                </div>

                <div className="preview-skills">
                    {portfolio.skills?.length > 0 ? (
                        portfolio.skills.map((skill, index) => (
                            <span key={index}>{skill}</span>
                        ))
                    ) : (
                        <p>No skills added yet.</p>
                    )}
                </div>
            </section>

            <section className="preview-content-section preview-projects-section">
                <div className="preview-section-heading">
                    <span>02 / SELECTED WORK</span>
                    <h2>Projects & creations.</h2>
                </div>

                <div className="preview-project-grid">
                    {portfolio.projects?.length > 0 ? (
                        portfolio.projects.map((project, index) => (
                            <article className="preview-project-card" key={index}>
                                <span className="preview-project-number">
                                    0{index + 1}
                                </span>

                                <h3>{project.title}</h3>

                                <p>{project.description}</p>

                                {project.technologies?.length > 0 && (
                                    <div className="preview-project-tech">
                                        {project.technologies.map((tech, i) => (
                                            <span key={i}>{tech}</span>
                                        ))}
                                    </div>
                                )}

                                <div className="preview-project-links">
                                    {project.github && (
                                        <a href={project.github} target="_blank" rel="noreferrer">
                                            GitHub ↗
                                        </a>
                                    )}

                                    {project.liveDemo && (
                                        <a href={project.liveDemo} target="_blank" rel="noreferrer">
                                            Live Demo ↗
                                        </a>
                                    )}
                                </div>
                            </article>
                        ))
                    ) : (
                        <p>No projects added yet.</p>
                    )}
                </div>
            </section>

            <footer className="preview-footer">
                <div>
                    <span>FOLIOZA.</span>
                    <p>Your work. Your story. Your space.</p>
                </div>

                <p>MADE TO STAND OUT.</p>
            </footer>

            <div className="preview-publish-bar">
                <div>
                    <span className="preview-publish-dot"></span>
                    <p>Your portfolio is ready to go public.</p>
                </div>

                <button
                    onClick={handlePublish}
                    disabled={publish}
                >
                    {publish ? "Publishing..." : "Publish portfolio ↗"}
                </button>
            </div>
        </main>
    );
}

export default Preview;
