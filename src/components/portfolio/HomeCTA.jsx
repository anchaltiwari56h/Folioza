
import "../ui/HomeCTA.css";

function HomeCTA() {
    return (
        <section className="home-cta">
            <div className="home-cta-decoration home-cta-decoration-one"></div>
            <div className="home-cta-decoration home-cta-decoration-two"></div>

            <div className="home-cta-content">
                <span className="home-cta-eyebrow">
                    ✦ YOUR NEXT CHAPTER STARTS HERE
                </span>

                <h2>
                    Your work deserves
                    <br />
                    <span>to be seen.</span>
                </h2>

                <p>
                    Bring your skills, projects, and ideas together
                    in one place. Your story is worth sharing.
                </p>

                <div className="home-cta-actions">
                    <a href="/signup" className="home-cta-primary">
                        Create your portfolio <span>↗</span>
                    </a>

                    <a href="/explore" className="home-cta-secondary">
                        Explore inspiration
                    </a>
                </div>

                <span className="home-cta-note">
                    NO LIMITS ON YOUR STORY. JUST START BUILDING.
                </span>
            </div>
        </section>
    );
}

export default HomeCTA;
