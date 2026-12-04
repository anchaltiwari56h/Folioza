
import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { getMyPortfolio, checkPortfolioLinks } from "../../services/api";
import "./vibeCheck.css";

const getPortfolios = (response) => {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.portfolios)) return response.portfolios;
    if (Array.isArray(response?.data)) return response.data;
    if (Array.isArray(response?.data?.portfolios)) {
        return response.data.portfolios;
    }
    return [];
};

const calculateAudit = (portfolio, linkAudit = []) => {
    const projects = portfolio.projects || [];
    const skills = portfolio.skills || [];

    const checks = [
        {
            category: "Profile Completeness",
            label: "Portfolio title",
            passed: Boolean(portfolio.title?.trim()),
            points: 1,
            tip: "Add a clear portfolio title."
        },
        {
            category: "Profile Completeness",
            label: "Professional headline",
            passed: Boolean(portfolio.headline?.trim()),
            points: 1,
            tip: "Add a headline that explains what you do."
        },
        {
            category: "Profile Completeness",
            label: "About section",
            passed: Boolean(portfolio.about?.trim()),
            points: 1,
            tip: "Write an About section that introduces you."
        },
        {
            category: "Content Game",
            label: "Skills added",
            passed: skills.length >= 3,
            points: 1,
            tip: "Add at least 3 relevant skills."
        },
        {
            category: "Content Game",
            label: "Skills variety",
            passed: skills.length >= 6,
            points: 1,
            tip: "Add more relevant skills to show your range."
        },
        {
            category: "Project Showcase",
            label: "Project showcase",
            passed: projects.length >= 1,
            points: 1,
            tip: "Add at least one project."
        },
        {
            category: "Project Showcase",
            label: "Project descriptions",
            passed: projects.length > 0 &&
                projects.every(project => project.description?.trim()),
            points: 1,
            tip: "Add descriptions to all your projects."
        },
        {
            category: "Project Showcase",
            label: "Project technologies",
            passed: projects.length > 0 &&
                projects.every(project => project.technologies?.length > 0),
            points: 1,
            tip: "Mention the technologies used in each project."
        },
        {
            category: "Project Showcase",
            label: "Project visuals",
            passed: projects.length > 0 &&
                projects.every(project =>
                    project.image?.trim() ||
                    project.images?.some(image => image?.trim())
                ),
            points: 1,
            tip: "Add a preview image to each project."
        },
        {
            category: "Link Check",
            label: "Live project links",
            checked: linkAudit.length > 0,
            passed: projects.length > 0 &&
                linkAudit.length > 0 &&
                projects.every(project => {
                    const checkedProject = linkAudit.find(
                        item => item.projectId === project._id
                    );

                    return (
                        checkedProject?.github?.status === "reachable" ||
                        checkedProject?.liveDemo?.status === "reachable"
                    );
                }),
            points: 1,
            tip: "Make sure every project has at least one working GitHub or Live Demo link."
        }
    ];

    const completedChecks = checks.filter(
        check => check.checked !== false
    );

    const earned = completedChecks.reduce(
        (total, check) => total + (check.passed ? check.points : 0),
        0
    );

    const availablePoints = completedChecks.reduce(
        (total, check) => total + check.points,
        0
    );

    const score = availablePoints > 0
        ? ((earned / availablePoints) * 10).toFixed(1)
        : "0.0";

    const recommendations = checks
        .filter(check => check.checked !== false && !check.passed)
        .map(check => ({
            priority:
                check.category === "Profile Completeness"
                    ? "High"
                    : check.category === "Project Showcase"
                        ? "High"
                        : "Medium",
            category: check.category,
            issue: check.label,
            action: check.tip
        }));

    if (!portfolio.isPublic) {
        recommendations.unshift({
            priority: "Medium",
            category: "Visibility",
            issue: "Portfolio is private",
            action: "Make your portfolio public when you're ready to share it."
        });
    }

    return {
        score,
        checks,
        recommendations,
        passed: completedChecks.filter(check => check.passed).length,
        total: completedChecks.length
    };
};

const getPortfolioGrade = (score) => {
    if (score >= 9) return { grade: "A+", label: "Excellent" };
    if (score >= 8) return { grade: "A", label: "Very Strong" };
    if (score >= 7) return { grade: "B", label: "Good" };
    if (score >= 5) return { grade: "C", label: "Needs Improvement" };

    return { grade: "D", label: "Needs Work" };
};

function VibeCheck() {
    const [portfolios, setPortfolios] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [animatedScore, setAnimatedScore] = useState(0);
    const [scanKey, setScanKey] = useState(0);
    const animationRef = useRef(null);
    const [linkAudit, setLinkAudit] = useState([]);
    const [linkLoading, setLinkLoading] = useState(false);
    const [linkError, setLinkError] = useState("");
    const [lastLinkChecked, setLastLinkChecked] = useState(null);

    const loadPortfolios = useCallback(async (initialLoad = false) => {
        try {
            if (!initialLoad) {
                setLoading(true);
                setError("");
            }

            const response = await getMyPortfolio();
            const result = getPortfolios(response);

            setPortfolios(result);

            setSelectedId(currentId => {
                const stillExists = result.some(
                    portfolio => portfolio._id === currentId
                );

                return stillExists
                    ? currentId
                    : result[0]?._id || "";
            });
        } catch (err) {
            console.error("Vibe Check error:", err);
            setError("Couldn't load your portfolios. Please try again.");
        } finally {
            setLoading(false);
        }
    }, []);

   useEffect(() => {
    let isMounted = true;

    const fetchPortfolios = async () => {
        try {
            const response = await getMyPortfolio();
            const result = getPortfolios(response);

            if (!isMounted) return;

            setPortfolios(result);

            setSelectedId(currentId => {
                const stillExists = result.some(
                    portfolio => portfolio._id === currentId
                );

                return stillExists
                    ? currentId
                    : result[0]?._id || "";
            });
        } catch (err) {
            console.error("Vibe Check error:", err);

            if (isMounted) {
                setError("Couldn't load your portfolios. Please try again.");
            }
        } finally {
            if (isMounted) {
                setLoading(false);
            }
        }
    };

    fetchPortfolios();

    return () => {
        isMounted = false;
    };
}, []);

    const selectedPortfolio = portfolios.find(
        portfolio => portfolio._id === selectedId
    );

    const audit = useMemo(() => {
        if (!selectedPortfolio) return null;

        const result = calculateAudit(selectedPortfolio, linkAudit);

        const completedChecks = result.checks.filter(
            check => check.checked !== false
        );

        const passedChecks = completedChecks.filter(
            check => check.passed
        );

        const remainingChecks = completedChecks.length - passedChecks.length;

        const completion = completedChecks.length > 0
            ? Math.round((passedChecks.length / completedChecks.length) * 100)
            : 0;

        return {
            ...result,
            completedChecks: completedChecks.length,
            passedChecks: passedChecks.length,
            remainingChecks,
            completion
        };
    }, [selectedPortfolio, linkAudit]);

    useEffect(() => {
        if (!audit) return;

        const target = Number(audit.score);
        const duration = 1600;
        let startTime = null;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            setAnimatedScore(target * easedProgress);

            if (progress < 1) {
                animationRef.current = requestAnimationFrame(animate);
            }
        };

        animationRef.current = requestAnimationFrame(() => {
            setAnimatedScore(0);
            startTime = null;
            animationRef.current = requestAnimationFrame(animate);
        });

        return () => {
            if (animationRef.current !== null) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [audit, scanKey]);

    const getScoreLabel = (score) => {
        if (score >= 9) return "Portfolio is looking elite!";
        if (score >= 7) return "Strong portfolio energy!";
        if (score >= 5) return "Good start. More glow-up needed.";
        return "Time for a portfolio glow-up.";
    };

    const handleLinkCheck = async () => {
        if (!selectedId) return;

        try {
            setLinkLoading(true);
            setLinkError("");
            setLinkAudit([]);

            const response = await checkPortfolioLinks(selectedId);
            const result = response?.data || response;

            setLinkAudit(result.projects || []);
            setLastLinkChecked(
                result.lastChecked || new Date().toISOString()
            );
        } catch (error) {
            console.error("Link audit error:", error);
            setLinkError("Couldn't check project links. Please try again.");
        } finally {
            setLinkLoading(false);
        }
    };

    return (
        <section className="vibe-check-page">
            <div className="vibe-check-container">

                <div className="vibe-header">
                    <div>
                        <p className="vibe-eyebrow">
                            FOLIOZA INTELLIGENCE
                        </p>

                        <h1>
                            Portfolio <span>Vibe Check.</span>
                        </h1>

                        <p className="vibe-subtitle">
                            No sugarcoating. Let's see how your portfolio
                            actually performs.
                        </p>
                    </div>

                    <button
                        className="vibe-rescan-btn"
                        onClick={() => {
                            setScanKey(previous => previous + 1);
                            loadPortfolios();
                        }}
                        disabled={loading}
                    >
                        {loading ? "Scanning..." : "↻ Re-scan"}
                    </button>
                </div>

                {loading && (
                    <div className="vibe-state">
                        <p>Checking your portfolio...</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="vibe-state vibe-error">
                        <p>{error}</p>
                        <button onClick={loadPortfolios}>
                            Try again
                        </button>
                    </div>
                )}

                {!loading && !error && portfolios.length === 0 && (
                    <div className="vibe-state">
                        <h2>No portfolio found yet.</h2>
                        <p>Create your first portfolio to unlock your Vibe Check.</p>
                    </div>
                )}

                {!loading && !error && portfolios.length > 0 && (
                    <>
                        <div className="vibe-toolbar">
                            <label htmlFor="vibe-portfolio-select">
                                Scanning portfolio
                            </label>

                            <select
                                id="vibe-portfolio-select"
                                value={selectedId}
                                onChange={event => setSelectedId(event.target.value)}
                            >
                                {portfolios.map(portfolio => (
                                    <option
                                        key={portfolio._id}
                                        value={portfolio._id}
                                    >
                                        {portfolio.title || "Untitled portfolio"}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {audit && (
                            <>
                                <div className="vibe-score-card">
                                    <div className="vibe-score-info">
                                        <p className="vibe-card-label">
                                            YOUR PORTFOLIO SCORE
                                        </p>

                                        <h2>
                                            {animatedScore.toFixed(1)}
                                            <span>/10</span>
                                        </h2>

                                        <p>{getScoreLabel(Number(audit.score))}</p>

                                        <div className="vibe-grade">
                                            <strong>
                                                {getPortfolioGrade(Number(audit.score)).grade}
                                            </strong>
                                            <span>
                                                {getPortfolioGrade(Number(audit.score)).label}
                                            </span>
                                        </div>

                                        <div className="vibe-score-progress">
                                            <div
                                                style={{
                                                    width: `${Number(audit.score) * 10}%`
                                                }}
                                            />
                                        </div>
                                    </div>

                                    <div className="vibe-circular-wrapper">
                                        <div
                                            className="vibe-circular-progress"
                                            style={{
                                                "--score-progress": `${animatedScore * 10}%`
                                            }}
                                        >
                                            <div className="vibe-circle-inner">
                                                <strong>{animatedScore.toFixed(1)}</strong>
                                                <span>OUT OF 10</span>
                                            </div>
                                        </div>

                                        <p className="vibe-circle-caption">
                                            Portfolio health
                                        </p>
                                    </div>

                                    <div className="vibe-score-summary">
                                        <div className="vibe-summary-item">
                                            <strong>{audit.passedChecks}</strong>
                                            <span>Checks passed</span>
                                        </div>

                                        <div className="vibe-summary-divider"></div>

                                        <div className="vibe-summary-item">
                                            <strong>{audit.remainingChecks}</strong>
                                            <span>Needs improvement</span>
                                        </div>

                                        <div className="vibe-summary-divider"></div>

                                        <div className="vibe-summary-item">
                                            <strong>{audit.completion}%</strong>
                                            <span>Completion</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="vibe-section-heading">
                                    <div>
                                        <p className="vibe-eyebrow">
                                            THE BREAKDOWN
                                        </p>
                                        <h2>What's the status?</h2>
                                    </div>
                                </div>

                                <div className="vibe-audit-grid">
                                    {[
                                        "Profile Completeness",
                                        "Content Game",
                                        "Project Showcase",
                                        "Link Check"
                                    ].map(category => {
                                        const categoryChecks = audit.checks.filter(
                                            check => check.category === category
                                        );

                                        const completedChecks = categoryChecks.filter(
                                            check => check.checked !== false
                                        );

                                        const passed = completedChecks.filter(
                                            check => check.passed
                                        ).length;

                                        return (
                                            <div
                                                className="vibe-audit-card"
                                                key={category}
                                            >
                                                <div className="vibe-audit-card-top">
                                                    <h3>{category}</h3>
                                                    <span>
                                                        {passed}/{completedChecks.length}
                                                    </span>
                                                </div>

                                                {categoryChecks.map(check => {
                                                    const isUnchecked =
                                                        check.category === "Link Check" &&
                                                        !check.checked;

                                                    return (
                                                        <div
                                                            className="vibe-check-row"
                                                            key={check.label}
                                                        >
                                                            <span>{check.label}</span>

                                                            <span className={
                                                                isUnchecked
                                                                    ? "vibe-pending"
                                                                    : check.passed
                                                                        ? "vibe-pass"
                                                                        : "vibe-fail"
                                                            }>
                                                                {isUnchecked
                                                                    ? "Not checked"
                                                                    : check.passed
                                                                        ? "Passed"
                                                                        : "Needs work"}
                                                            </span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="vibe-link-section">
                                    <div className="vibe-link-header">
                                        <div>
                                            <p className="vibe-eyebrow">EXTERNAL LINKS</p>
                                            <h2>Live Link Audit</h2>
                                            <p>
                                                Check whether your project links are responding online.
                                            </p>
                                        </div>

                                        <button
                                            className="vibe-link-btn"
                                            onClick={handleLinkCheck}
                                            disabled={linkLoading}
                                        >
                                            {linkLoading ? "Checking..." : "↻ Check Links"}
                                        </button>
                                    </div>

                                    {linkLoading && (
                                        <div className="vibe-link-scanning">
                                            <div className="vibe-scanning-line" />
                                            <p>Scanning your project links...</p>
                                        </div>
                                    )}

                                    {linkError && (
                                        <p className="vibe-link-error">{linkError}</p>
                                    )}

                                    {!linkLoading && linkAudit.length > 0 && (
                                        <div className="vibe-link-results">
                                            {linkAudit.map((project, index) => (
                                                <div
                                                    className="vibe-link-project"
                                                    key={project.projectId || index}
                                                >
                                                    <h3>{project.title || "Untitled project"}</h3>

                                                    {["github", "liveDemo"].map(type => {
                                                        const link = project[type];

                                                        const statusMap = {
                                                            reachable: {
                                                                label: "Reachable",
                                                                className: "valid"
                                                            },
                                                            not_found: {
                                                                label: "Not Found",
                                                                className: "invalid"
                                                            },
                                                            restricted: {
                                                                label: "Access Restricted",
                                                                className: "missing"
                                                            },
                                                            timeout: {
                                                                label: "Timed Out",
                                                                className: "missing"
                                                            },
                                                            could_not_verify: {
                                                                label: "Could Not Verify",
                                                                className: "missing"
                                                            },
                                                            http_error: {
                                                                label: "HTTP Error",
                                                                className: "invalid"
                                                            },
                                                            invalid_url: {
                                                                label: "Invalid URL",
                                                                className: "invalid"
                                                            },
                                                            blocked: {
                                                                label: "Blocked",
                                                                className: "missing"
                                                            },
                                                            too_many_redirects: {
                                                                label: "Too Many Redirects",
                                                                className: "missing"
                                                            },
                                                            missing: {
                                                                label: "Missing",
                                                                className: "missing"
                                                            }
                                                        };

                                                        const status = statusMap[link?.status] || {
                                                            label: "Unknown Status",
                                                            className: "missing"
                                                        };

                                                        return (
                                                            <div
                                                                className="vibe-link-row"
                                                                key={type}
                                                            >
                                                                <div>
                                                                    <span className="vibe-link-type">
                                                                        {type === "github"
                                                                            ? "GitHub"
                                                                            : "Live Demo"}
                                                                    </span>

                                                                    <p className="vibe-link-url">
                                                                        {link.url || "No URL added"}
                                                                    </p>
                                                                </div>

                                                                <div className="vibe-link-status-group">
                                                                    <span className={`vibe-link-status ${status.className}`}>
                                                                        {status.label}
                                                                    </span>

                                                                    {link.statusCode && (
                                                                        <span className="vibe-link-code">
                                                                            HTTP {link.statusCode}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {!linkLoading && linkAudit.length === 0 && !linkError && (
                                        <p className="vibe-link-empty">
                                            Click "Check Links" to audit your project URLs.
                                        </p>
                                    )}

                                    {lastLinkChecked && (
                                        <p className="vibe-last-checked">
                                            Last checked: {new Date(lastLinkChecked).toLocaleString()}
                                        </p>
                                    )}

                                    <p className="vibe-link-note">
                                        Links are checked using HTTP requests. Some websites may block automated checks.
                                    </p>
                                </div>

                                <div className="vibe-glowup-section">
                                    <p className="vibe-eyebrow">
                                        YOUR NEXT MOVES
                                    </p>

                                    <h2>Glow-Up Moves ✦</h2>

                                    {audit.recommendations.length > 0 ? (
                                        <div className="vibe-recommendations">
                                            {audit.recommendations.map((tip, index) => (
                                                <div
                                                    className="vibe-recommendation"
                                                    key={`${index}-${tip.issue}`}
                                                >
                                                    <div className="vibe-recommendation-top">
                                                        <span className="vibe-recommendation-number">
                                                            {String(index + 1).padStart(2, "0")}
                                                        </span>

                                                        <span className={`vibe-priority ${tip.priority.toLowerCase()}`}>
                                                            {tip.priority} Priority
                                                        </span>
                                                    </div>

                                                    <div className="vibe-recommendation-content">
                                                        <span className="vibe-recommendation-category">
                                                            {tip.category}
                                                        </span>

                                                        <h3>{tip.issue}</h3>
                                                        <p>{tip.action}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="vibe-all-clear">
                                            All current checks passed. Your portfolio
                                            is looking strong!
                                        </p>
                                    )}
                                </div>

                                <p className="vibe-disclaimer">
                                    Portfolio score is based on profile completeness, project quality,
                                    and verified link-check results. Visual responsiveness is not tested yet.
                                </p>
                            </>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}

export default VibeCheck;
