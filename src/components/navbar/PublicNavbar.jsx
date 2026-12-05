
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./navbar.css";
import foliozaLogo from "./folioza-logo.png";

function PublicNavbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(
        Boolean(localStorage.getItem("token"))
    );

    const navigate = useNavigate();

    const closeMenu = () => setMenuOpen(false);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setIsLoggedIn(false);
        closeMenu();
        navigate("/");
    };

    return (
        <header className="public-navbar">
            <div className="navbar-container">

                <a href="/" className="navbar-brand" onClick={closeMenu}>
                    <img src={foliozaLogo} alt="Folioza" />
                </a>

                <nav className="navbar-links">
                    <a href="#explore">Explore</a>
                    <a href="#features">Features</a>
                    <a href="#ai">AI</a>
                </nav>

                <div className="navbar-actions">
                    {isLoggedIn ? (
                        <>
                            <button
                                className="navbar-login"
                                onClick={() => navigate("/dashboard")}
                            >
                                Dashboard
                            </button>

                            <button
                                className="navbar-create"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <a href="/login" className="navbar-login">
                                Login
                            </a>

                            <a href="/signup" className="navbar-create">
                                Create Portfolio
                            </a>
                        </>
                    )}
                </div>

                <button
                    className={`navbar-menu-button ${menuOpen ? "active" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

            </div>

            <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
                <nav className="mobile-menu-links">
                    <a href="#explore" onClick={closeMenu}>Explore</a>
                    <a href="#features" onClick={closeMenu}>Features</a>
                    <a href="#ai" onClick={closeMenu}>AI</a>
                </nav>

                {isLoggedIn ? (
                    <>
                        <a
                            href="/dashboard"
                            className="mobile-menu-create"
                            onClick={closeMenu}
                        >
                            Dashboard <span>↗</span>
                        </a>

                        <button
                            className="mobile-menu-create"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <a
                            href="/login"
                            className="mobile-menu-create"
                            onClick={closeMenu}
                        >
                            Login <span>↗</span>
                        </a>

                        <a
                            href="/signup"
                            className="mobile-menu-create"
                            onClick={closeMenu}
                        >
                            Create Portfolio <span>↗</span>
                        </a>
                    </>
                )}
            </div>
        </header>
    );
}

export default PublicNavbar;
