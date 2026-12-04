
import "../ui/portfolioShowcase.css";
import { useEffect, useState } from "react";


function PortfolioShowcase() {
    const [portfolios, setPortfolios] = useState([]);

        useEffect(() => {
            const fetchPortfolios = async () => {
                try {
                    const response = await fetch("http://localhost:5000/api/portfolios");
                    const data = await response.json();

                    if (response.ok) {
                        setPortfolios(
                            (data.portfolios || [])
                                .filter((portfolio) => portfolio.isPublic)
                                .slice(0, 3)
                        );
                    }
                } catch (error) {
                    console.error("Failed to load featured portfolios:", error);
                }
            };

            fetchPortfolios();
        }, []);

    return (
        <section className="showcase-section" id="explore">
            <div className="showcase-heading">
                <span className="showcase-eyebrow">
                    ✦ MADE TO STAND OUT
                </span>

                <h2>
                    Every talent has
                    <br />
                    <span>a story to tell.</span>
                </h2>

                <p>
                    Get inspired by different styles of portfolios.
                    Your next chapter starts with your own.
                </p>
            </div>

            <div className="showcase-grid">
                {portfolios.map((portfolio, index) => (
                   <a
    href={`/${encodeURIComponent(portfolio.user?.username || "")}/${portfolio._id}`}
    className={`showcase-card ${portfolio.category?.toLowerCase() || "creator"}`}
    key={portfolio._id}
> 
                        <div className="showcase-card-top">
                            <span className="showcase-card-brand">
                                folioza<span>.</span>
                            </span>
                            <span className="showcase-card-number">
                                / {String(index + 1).padStart(2, "0")}
                            </span>
                        </div>

                        <div className="showcase-profile">
                            <div className="showcase-avatar">
                                {portfolio.user?.profile?.avatar ? (
                                    <img
                                        src={portfolio.user.profile.avatar}
                                        alt={portfolio.user.name}
                                    />
                                ) : (
                                    portfolio.user?.name?.charAt(0).toUpperCase() || "U"
                                )}
                            </div>

                            <span className="showcase-role">
                                {(portfolio.category || "CREATOR").toUpperCase()}
                            </span>
                        </div>

                        <h3>
                            {portfolio.title}
                            <br />
                            <span>{portfolio.highlight}</span>
                        </h3>

                    <p className="showcase-description">
                        {portfolio.headline || portfolio.about || "Explore my portfolio."}
                    </p>

                        <div className="showcase-skills">
                        {(portfolio.skills || []).slice(0, 3).map((skill) => (
                            <span key={skill}>{skill}</span>
                        ))}
                    </div>
                        

                        <div className="showcase-card-bottom">
                           <span>{portfolio.user?.name || "Folioza Creator"}</span>
                            <span>↗</span>
                        </div>
                   </a>
                ))}
            </div>

            <div className="showcase-footer">
                <span>YOUR SKILLS. YOUR STYLE. YOUR STORY.</span>
                <a href="/signup">
                    Create your own <span>↗</span>
                </a>
            </div>
        </section>
    );
}

export default PortfolioShowcase;
