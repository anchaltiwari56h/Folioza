
import "./hero.css";

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">

                <div className="hero-badge">
                    <span>✦</span> YOUR STORY DESERVES THE SPOTLIGHT
                </div>

                <h1 className="hero-title">
                    <span className="hero-title-line">
                        YOU WEREN'T MADE
                    </span>
                    <span className="hero-title-line hero-title-gradient">
                        TO BLEND IN.
                    </span>
                </h1>

                <p className="hero-description">
                    Turn your talent into your next opportunity.
                    <br className="desktop-break" />
                    Create a portfolio that feels like you, stands out,
                    and opens new doors.
                </p>

                <div className="hero-actions">
                    <a href="/signup" className="hero-primary-btn">
                        Create your portfolio <span>↗</span>
                    </a>

                    <a href="/explore" className="hero-secondary-btn">
                        Explore portfolios <span>✧</span>
                    </a>
                </div>

                <div className="hero-note">
                    YOUR WORK. YOUR WORLD. YOUR MOMENT.
                </div>

            </div>

            {/* Decorative floating elements */}
            <div className="hero-orb hero-orb-one"></div>
            <div className="hero-orb hero-orb-two"></div>

            <div className="hero-sparkle sparkle-one">✦</div>
            <div className="hero-sparkle sparkle-two">✧</div>
            <div className="hero-sparkle sparkle-three">✦</div>
        </section>
    );
}

export default Hero;
