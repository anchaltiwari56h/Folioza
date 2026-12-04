
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getMyPortfolio,
    deletePortfolio,
    togglePortfolioPublish,
} from "../../services/api";
import "./dashboard.css";

function Dashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [portfolio, setPortfolio] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    const fetchPortfolios = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getMyPortfolio();
            setPortfolio(data.portfolios || []);
        } catch (error) {
            console.error("Dashboard portfolio error:", error);
            setError(error.message || "Unable to load portfolios.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
    let isMounted = true;

    const loadPortfolios = async () => {
        try {
            const data = await getMyPortfolio();

            if (isMounted) {
                setPortfolio(data.portfolios || []);
            }
        } catch (error) {
            console.error("Dashboard portfolio error:", error);

            if (isMounted) {
                setError(error.message || "Unable to load portfolios.");
            }
        } finally {
            if (isMounted) {
                setLoading(false);
            }
        }
    };

    loadPortfolios();

    return () => {
        isMounted = false;
    };
}, []);


    const handleDelete = async (portfolioId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this portfolio?"
        );

        if (!confirmed) return;

        try {
            await deletePortfolio(portfolioId);

            setPortfolio((current) =>
                current.filter((item) => item._id !== portfolioId)
            );
        } catch (error) {
            console.error("Delete portfolio error:", error);
            alert(error.message || "Failed to delete portfolio.");
        }
    };

    const handlePublishToggle = async (item) => {
        try {
            setUpdatingId(item._id);

            const result = await togglePortfolioPublish(
                item._id,
                !item.isPublic
            );

            setPortfolio((current) =>
                current.map((portfolioItem) =>
                    portfolioItem._id === item._id
                        ? {
                              ...portfolioItem,
                              isPublic: result.portfolio.isPublic,
                          }
                        : portfolioItem
                )
            );
        } catch (error) {
            console.error("Publish update error:", error);
            alert(error.message || "Unable to update publishing status.");
        } finally {
            setUpdatingId(null);
        }
    };

    const getPublicUrl = (item) => {
        const username = item.user?.username || user.username;

        if (!username) return "";

        return `${window.location.origin}/${username}/${item._id}`;
    };

    const handleCopyLink = async (item) => {
        const publicUrl = getPublicUrl(item);

        if (!publicUrl) {
            alert("Username not found. Please update your profile first.");
            return;
        }

        try {
            await navigator.clipboard.writeText(publicUrl);
            alert("Public portfolio link copied!");
        } catch (error) {
            console.error("Copy link error:", error);
            alert("Unable to copy link. Please copy it manually: " + publicUrl);
        }
    };

    const handleViewPublic = (item) => {
        const publicUrl = getPublicUrl(item);

        if (!publicUrl) {
            alert("Username not found. Please update your profile first.");
            return;
        }

        window.open(publicUrl, "_blank", "noopener,noreferrer");
    };

    const publishedCount = portfolio.filter(
        (item) => item.isPublic
    ).length;

    return (
        <section className="dash-page">
            <main className="dash-container">

                <header className="dash-header">
                    <div>
                        <p className="dash-label">YOUR WORKSPACE</p>
                        <h1>Welcome back, {user?.name || "Creator"}.</h1>
                        <p className="dash-subtitle">
                            Build, customize and share your professional portfolios.
                        </p>
                    </div>

                    <button
                        className="dash-primary-btn"
                        onClick={() => navigate("/create")}
                    >
                        + Create Portfolio
                    </button>
                </header>

                <div className="dash-overview">
                    <div className="overview-card">
                        <span>My Portfolios</span>
                        <strong>{portfolio.length}</strong>
                        <p>All your creative work</p>
                    </div>

                    <div className="overview-card">
                        <span>Published</span>
                        <strong>{publishedCount}</strong>
                        <p>Publicly available portfolios</p>
                    </div>

                    <div className="overview-card">
                        <span>Drafts</span>
                        <strong>{portfolio.length - publishedCount}</strong>
                        <p>Work in progress</p>
                    </div>
                </div>

                <div className="dash-section">
                    <div className="section-heading">
                        <div>
                            <h2>Your Portfolios</h2>
                            <p>Manage all your portfolios from one place.</p>
                        </div>

                        <button
                            className="dash-secondary-btn"
                            onClick={() => navigate("/create")}
                        >
                            + Create New
                        </button>
                    </div>

                    {loading && (
                        <div className="dash-message">
                            Loading your portfolios...
                        </div>
                    )}

                    {!loading && error && (
                        <div className="dash-message error-message">
                            <h3>Something went wrong</h3>
                            <p>{error}</p>
                            <button onClick={fetchPortfolios}>
                                Try Again
                            </button>
                        </div>
                    )}

                    {!loading && !error && portfolio.length === 0 && (
                        <div className="empty-portfolio">
                            <div className="empty-icon">+</div>
                            <h3>No portfolios yet</h3>
                            <p>
                                Create your first portfolio and start showcasing your work.
                            </p>
                            <button
                                className="dash-primary-btn"
                                onClick={() => navigate("/create")}
                            >
                                Create Your Portfolio
                            </button>
                        </div>
                    )}

                    {!loading && !error && portfolio.length > 0 && (
                        <div className="portfolio-grid">
                            {portfolio.map((item) => (
                                <article className="portfolio-card" key={item._id}>

                                    <div className="portfolio-card-top">
                                        <div className="portfolio-card-icon">
                                            {item.title?.charAt(0)?.toUpperCase() || "P"}
                                        </div>

                                        <span
                                            className={
                                                item.isPublic
                                                    ? "portfolio-status published"
                                                    : "portfolio-status draft"
                                            }
                                        >
                                            {item.isPublic ? "Published" : "Draft"}
                                        </span>
                                    </div>

                                    <div className="portfolio-card-content">
                                        <h3>{item.title}</h3>
                                        <p>
                                            {item.headline || "No headline added yet."}
                                        </p>
                                    </div>

                                    <div className="portfolio-card-stats">
                                        <span>{item.skills?.length || 0} Skills</span>
                                        <span>{item.projects?.length || 0} Projects</span>
                                    </div>

                                    <div className="portfolio-card-actions">
                                        <button
                                            className="card-preview-btn"
                                            onClick={() =>
                                                navigate("/preview", {
                                                    state: { portfolioId: item._id },
                                                })
                                            }
                                        >
                                            Preview
                                        </button>

                                        <button
                                            className="card-edit-btn"
                                            onClick={() =>
                                                navigate("/builder", {
                                                    state: {
                                                        portfolioId: item._id,
                                                        template: item.theme,
                                                    },
                                                })
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="card-delete-btn"
                                            onClick={() => handleDelete(item._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>

                                    <div className="portfolio-management-actions">
                                        <button
                                            className="manage-publish-btn"
                                            disabled={updatingId === item._id}
                                            onClick={() => handlePublishToggle(item)}
                                        >
                                            {updatingId === item._id
                                                ? "Updating..."
                                                : item.isPublic
                                                ? "Unpublish"
                                                : "Publish"}
                                        </button>

                                        {item.isPublic && (
                                            <>
                                                <button
                                                    className="manage-view-btn"
                                                    onClick={() => handleViewPublic(item)}
                                                >
                                                    View Public
                                                </button>

                                                <button
                                                    className="manage-copy-btn"
                                                    onClick={() => handleCopyLink(item)}
                                                >
                                                    Copy Link
                                                </button>
                                            </>
                                        )}
                                    </div>

                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </section>
    );
}

export default Dashboard;
