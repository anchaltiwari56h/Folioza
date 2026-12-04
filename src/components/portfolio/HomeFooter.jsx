
import "../ui/HomeFooter.css";
import foliozaLogo from "../navbar/folioza-logo.png";

function HomeFooter() {
    return (
        <footer className="home-footer">
            <div className="home-footer-main">
                <div className="home-footer-brand">
                    <a href="/" className="home-footer-logo">
                        <img src={foliozaLogo} alt="Folioza" />
                    </a>

                    <p>
                        A home for your work, your ideas,
                        and everything you're becoming.
                    </p>

                    <span className="home-footer-tagline">
                        YOUR WORK. YOUR WORLD. YOUR MOMENT.
                    </span>
                </div>

                <div className="home-footer-column">
                    <h3>Explore</h3>
                    <a href="#explore">Portfolios</a>
                    <a href="#features">Features</a>
                    <a href="#ai">AI Assistant</a>
                </div>

                <div className="home-footer-column">
                    <h3>Get started</h3>
                    <a href="/signup">Create portfolio</a>
                    <a href="/login">Login</a>
                    <a href="/explore">Explore all</a>
                </div>
            </div>

            <div className="home-footer-bottom">
                <span>
                    © {new Date().getFullYear()} Folioza. All rights reserved.
                </span>

                <a href="#top" onClick={(event) => {
                    event.preventDefault();
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }}>
                    Back to top ↑
                </a>
            </div>
        </footer>
    );
}

export default HomeFooter;
