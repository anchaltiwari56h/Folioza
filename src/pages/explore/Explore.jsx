
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./explore.css";

function Explore() {
    const [search, setSearch] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [portfolios, setPortfolios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Category filtering will be fully supported after we add
    // a category field to the Portfolio model.
    const categories = [
        "All",
        "Developer",
        "Designer",
        "Student",
        "Creator",
        "Photographer",
        "Freelancer",
        "Other",
        ];

    useEffect(() => {
        let ignore = false;

        async function fetchPortfolios() {
            try {
                setLoading(true);
                setError("");

               const response = await fetch(
    `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/portfolios`
);

                if (!response.ok) {
                    throw new Error("Could not load portfolios.");
                }

                const data = await response.json();

                if (!ignore) {
                    setPortfolios(data.portfolios || []);
                }
            } catch (err) {
                if (!ignore) {
                    setError(err.message || "Something went wrong.");
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        fetchPortfolios();

        return () => {
            ignore = true;
        };
    }, []);

    // Search through actual backend portfolio fields.
    const filteredPortfolios = portfolios.filter((portfolio) => {
        const creatorName = portfolio.user?.name || "";
        const title = portfolio.title || "";
        const headline = portfolio.headline || "";
        const about = portfolio.about || "";

        const skills = Array.isArray(portfolio.skills)
            ? portfolio.skills.join(" ")
            : "";
        
        const projects = Array.isArray(portfolio.projects)
            ? portfolio.projects
                .map((project) =>
                    `${project.title || ""} ${project.description || ""} ${
                        project.technologies || ""
                    }`
                )
                .join(" ")
            : "";

        const searchableText = `
            ${creatorName}
            ${title}
            ${headline}
            ${about}
            ${skills}
            ${projects}
        `.toLowerCase();

        const matchesSearch = searchableText.includes(
            search.trim().toLowerCase()
        );
                const matchesCategory =
            activeCategory === "All" ||
            portfolio.category === activeCategory;

                return matchesSearch && matchesCategory;
    });

    return (
        <main className="explore-page">

            {/* Hero */}
            <section className="explore-hero">
                <span className="explore-eyebrow">
                    ✦ THE FOLIOZA COMMUNITY
                </span>

                <h1>
                    Discover work.
                    <br />
                    <span>Get inspired.</span>
                </h1>

                <p>
                    Explore portfolios, discover new talent,
                    and find inspiration for your next chapter.
                </p>

                <div className="explore-search">
                    <span>⌕</span>

                    <input
                        type="search"
                        placeholder="Search creators, skills, projects..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                </div>
            </section>

            {/* Portfolio Results */}
            <section className="explore-results">

                <div className="explore-results-heading">
                    <div>
                        <span className="explore-section-label">
                            FIND YOUR INSPIRATION
                        </span>

                        <h2>Explore portfolios</h2>
                    </div>

                    <span className="explore-count">
                        {loading
                            ? "Loading..."
                            : `${filteredPortfolios.length} portfolios`}
                    </span>
                </div>

                <div className="explore-filters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={
                                activeCategory === category
                                    ? "explore-filter active"
                                    : "explore-filter"
                            }
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                
                </div>

                {loading ? (
                    <div className="explore-message">
                        <div className="explore-spinner"></div>
                        <p>Discovering amazing portfolios...</p>
                    </div>

                ) : error ? (
                    <div className="explore-message explore-error">
                        <h3>We couldn't load portfolios.</h3>
                        <p>{error}</p>

                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                        >
                            Try again
                        </button>
                    </div>

                ) : filteredPortfolios.length === 0 ? (
                    <div className="explore-empty">
                        <span>✧</span>

                        <h3>
                            {portfolios.length === 0
                                ? "The showcase is just getting started."
                                : "No matching portfolios found."}
                        </h3>

                        <p>
                            {portfolios.length === 0
                                ? "Once portfolios are published, they'll appear here."
                                : "Try searching with another name, skill, or project."}
                        </p>

                       {(search || activeCategory !== "All") && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setActiveCategory("All");
                            }}
                        >
                            Clear all filters
                        </button>
                    )}
                       
                    </div>

                ) : (
                    <div className="explore-grid">
                        {filteredPortfolios.map((portfolio, index) => {

                            const id = portfolio._id;

                            const creatorName =
                                portfolio.user?.name || "Creator";

                            const title =
                                portfolio.title || "Untitled Portfolio";

                            const headline =
                                portfolio.headline ||
                                portfolio.about ||
                                "Discover this creator's work and projects.";

                            const username = portfolio.user?.username;

                            const avatar = portfolio.user?.profile?.avatar;

                            const initials = creatorName
                                .split(" ")
                                .map((part) => part[0])
                                .join("")
                                .slice(0, 2)
                                .toUpperCase();

                            const publicPath = username
                                ? `/${encodeURIComponent(username)}/${id}`
                                : null;

                            return (
                                <article
                                    className="explore-card"
                                    key={id}
                                >
                                    <div className="explore-card-art">

                                        <span className="explore-card-brand">
                                            folioza<span>.</span>
                                        </span>

                                        <div className="explore-card-avatar">
                                            {avatar ? (
                                                <img
                                                    src={avatar}
                                                    alt={`${creatorName}'s profile`}
                                                />
                                            ) : (
                                                initials
                                            )}
                                        </div>

                                        <span className="explore-card-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <div className="explore-card-body">

                                        <span className="explore-card-category">
                                            Portfolio
                                        </span>

                                        <h3>{title}</h3>

                                        <p className="explore-creator-name">
                                            By {creatorName}
                                        </p>

                                        <p>{headline}</p>

                                        {Array.isArray(portfolio.skills) &&
                                            portfolio.skills.length > 0 && (
                                                <div className="explore-card-skills">
                                                    {portfolio.skills
                                                        .slice(0, 3)
                                                        .map((skill) => (
                                                            <span key={skill}>
                                                                {skill}
                                                            </span>
                                                        ))}
                                                </div>
                                            )}

                                        {publicPath ? (
                                            <Link
                                                to={publicPath}
                                                className="explore-card-link"
                                            >
                                                View portfolio <span>↗</span>
                                            </Link>
                                        ) : (
                                            <span className="explore-card-unavailable">
                                                Public link unavailable
                                            </span>
                                        )}

                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </main>
    );
}

export default Explore;
