
import "../ui/features.css";

const features = [
    {
        number: "01",
        icon: "✳",
        title: "Your portfolio, your rules.",
        description:
            "Build a portfolio from scratch or start with a template. Customize your content and make the final result feel like you.",
        tag: "FULL CREATIVE CONTROL",
        style: "feature-purple",
    },
    {
        number: "02",
        icon: "✧",
        title: "Let AI help you shine.",
        description:
            "Improve your bio, project descriptions, and experience with AI-assisted writing that helps communicate your skills clearly.",
        tag: "AI-POWERED WRITING",
        style: "feature-pink",
    },
    {
        number: "03",
        icon: "↗",
        title: "One link. More possibilities.",
        description:
            "Publish your portfolio and share a public link so recruiters, clients, and collaborators can discover your work.",
        tag: "READY TO SHARE",
        style: "feature-blue",
    },
];

function Features() {
    return (
        <section className="features-section" id="features">
            <div className="features-heading">
                <span className="features-eyebrow">
                    THE FOLIOZA ADVANTAGE
                </span>

                <h2>
                    Everything you need.
                    <br />
                    <span>Nothing holding you back.</span>
                </h2>

                <p>
                    From your first draft to your published portfolio,
                    everything starts with your story.
                </p>
            </div>

            <div className="features-grid">
                {features.map((feature) => (
                    <article
                        className={`feature-card ${feature.style}`}
                        key={feature.number}
                    >
                        <div className="feature-card-top">
                            <span className="feature-icon">
                                {feature.icon}
                            </span>
                            <span className="feature-number">
                                {feature.number}
                            </span>
                        </div>

                        <div className="feature-card-content">
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </div>

                        <div className="feature-card-bottom">
                            <span>{feature.tag}</span>
                            <span className="feature-arrow">↗</span>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Features;
