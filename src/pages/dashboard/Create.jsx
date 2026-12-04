
import { useNavigate } from "react-router-dom";
import "./create.css";

function Create() {
    const navigate = useNavigate();

    const templates = [
        {
            id: "developer",
            name: "Developer",
            description: "Clean portfolio for developers and programmers.",
            number: "01",
            tag: "TECH & CODE",
        },
        {
            id: "minimal",
            name: "Minimal",
            description: "Simple, elegant and distraction-free design.",
            number: "02",
            tag: "LESS IS MORE",
        },
        {
            id: "creative",
            name: "Creative",
            description: "A bold portfolio for creative professionals.",
            number: "03",
            tag: "STAND OUT",
        },
        {
            id: "professional",
            name: "Professional",
            description: "A refined layout for showcasing your experience.",
            number: "04",
            tag: "CAREER READY",
        },
    ];

    const handleCreateFromScratch = () => {
        navigate("/builder", {
            state: { template: null },
        });
    };

    const handleUseTemplate = (templateId) => {
        navigate("/builder", {
            state: { template: templateId },
        });
    };

    return (
        <main className="create-page">

            <section className="create-hero">
                <span className="create-eyebrow">
                    YOUR STORY STARTS HERE
                </span>

                <h1>
                    Create something
                    <span> extraordinary.</span>
                </h1>

                <p>
                    Your work deserves more than a basic page.
                    Build a portfolio that reflects your personality,
                    creativity and potential.
                </p>

                <div className="create-hero-note">
                    <span></span>
                    YOUR SPACE. YOUR STORY. YOUR PORTFOLIO.
                </div>
            </section>

            <section className="scratch-section">
                <div className="scratch-card">
                    <div className="scratch-content">
                        <span className="create-card-label">
                            START FRESH
                        </span>

                        <h2>Build it your way.</h2>

                        <p>
                            Begin with a blank canvas. Choose your
                            content, structure and style from the ground up.
                        </p>

                        <button
                            onClick={handleCreateFromScratch}
                            className="scratch-button"
                        >
                            Create from scratch <span>↗</span>
                        </button>
                    </div>

                    <div className="scratch-visual">
                        <div className="scratch-window">
                            <div className="scratch-window-top">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <div className="scratch-window-body">
                                <div className="scratch-line short"></div>
                                <div className="scratch-line long"></div>
                                <div className="scratch-line medium"></div>
                                <div className="scratch-shapes">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>

                        <span className="scratch-plus">+</span>
                    </div>
                </div>
            </section>

            <section className="templates-section">
                <div className="templates-heading">
                    <div>
                        <span className="create-eyebrow">
                            FIND YOUR STYLE
                        </span>
                        <h2>Start with a template.</h2>
                        <p>
                            A beautiful starting point. Make it yours.
                        </p>
                    </div>

                    <span className="template-count">
                        04 DESIGNS
                    </span>
                </div>

                <div className="create-template-grid">
                    {templates.map((template) => (
                        <article
                            key={template.id}
                            className={`create-template-card template-${template.id}`}
                        >
                            <div className="template-preview">
                                <div className="template-preview-top">
                                    <span>{template.number}</span>
                                    <span>FOLIOZA.</span>
                                </div>

                                <div className="template-preview-content">
                                    <span className="template-preview-tag">
                                        {template.tag}
                                    </span>

                                    <div className="template-preview-title">
                                        {template.name}
                                    </div>

                                    <div className="template-preview-lines">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>

                                    <div className="template-preview-blocks">
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>

                            <div className="template-info">
                                <div>
                                    <span className="template-index">
                                        TEMPLATE {template.number}
                                    </span>

                                    <h3>{template.name}</h3>

                                    <p>{template.description}</p>
                                </div>

                                <button
                                    onClick={() => handleUseTemplate(template.id)}
                                    className="template-use-button"
                                >
                                    Use template <span>↗</span>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <footer className="create-footer">
                <span>FOLIOZA.</span>
                <p>Every great story deserves a beautiful space.</p>
            </footer>

        </main>
    );
}

export default Create;
