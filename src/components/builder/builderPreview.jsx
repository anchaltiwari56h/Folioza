
import { useState } from "react";
import "./builderPreview.css";

const skillCategories = {
    "Frontend Development": [
        "React", "JavaScript", "HTML", "CSS",
        "HTML5", "CSS3", "Vue", "Angular",
    ],
    "Backend Development": [
        "Node.js", "Express", "Python", "Java",
        "PHP", "Django", "Spring",
    ],
    "Database": [
        "MongoDB", "MySQL", "PostgreSQL",
        "Firebase", "SQLite",
    ],
    "Mobile Development": [
        "Kotlin", "React Native", "Android",
        "Jetpack Compose", "Flutter",
    ],
    "Tools & Platforms": [
        "Git", "GitHub", "Postman", "Docker",
        "VS Code", "Figma",
    ],
};

const skillIcons = {
    react: "react/react-original",
    javascript: "javascript/javascript-original",
    html: "html5/html5-original",
    html5: "html5/html5-original",
    css: "css3/css3-original",
    css3: "css3/css3-original",
    "node.js": "nodejs/nodejs-original",
    nodejs: "nodejs/nodejs-original",
    express: "express/express-original",
    mongodb: "mongodb/mongodb-original",
    python: "python/python-original",
    java: "java/java-original",
    kotlin: "kotlin/kotlin-original",
    "react native": "react/react-original",
    flutter: "flutter/flutter-original",
    git: "git/git-original",
    github: "github/github-original",
    firebase: "firebase/firebase-plain",
    mysql: "mysql/mysql-original",
    docker: "docker/docker-original",
    postman: "postman/postman-original",
};

function BuilderPreview({ formData, template }) {
    const [selectedImage, setSelectedImage] = useState(null);

    const {
        title,
        headline,
        about,
        skills = [],
        projects = [],
    } = formData;

    const groupedSkills = Object.entries(skillCategories)
        .map(([category, categorySkills]) => ({
            category,
            items: skills.filter(skill =>
                categorySkills.some(
                    item => item.toLowerCase() === skill.trim().toLowerCase()
                )
            ),
        }))
        .filter(group => group.items.length > 0);

    const otherSkills = skills.filter(skill =>
        !Object.values(skillCategories).flat().some(
            item => item.toLowerCase() === skill.trim().toLowerCase()
        )
    );

    if (otherSkills.length > 0) {
        groupedSkills.push({
            category: "Other Skills",
            items: otherSkills,
        });
    }

    return (
        <aside className="builder-preview">

            <div className="preview-topbar">
                <div>
                    <span className="preview-live-dot"></span>
                    Live Preview
                </div>

                <span className="preview-device-label">
                    Portfolio
                </span>
            </div>

            <div className={`preview-website preview-theme-${template || "developer"}`}>

                {/* Navbar */}
                <nav className="preview-navbar">
                    <h3>
                        {title || "Your Name"}
                        <span>.</span>
                    </h3>

                    <div>
                        <span>About</span>
                        <span>Skills</span>
                        <span>Projects</span>
                    </div>
                </nav>

                {/* Hero */}
                <section className="preview-hero">
                    <span className="preview-hello">
                        Hello, I'm
                    </span>

                    <h1>{title || "Your Name"}</h1>

                    <h2>
                        {headline || "Your Professional Headline"}
                    </h2>

                    <p>
                        {about ||
                            "Your introduction will appear here. Tell visitors about yourself, your interests and your work."
                        }
                    </p>

                    <button type="button">
                        Explore My Work
                    </button>
                </section>

                {/* Skills */}
                <section className="preview-content-section">
                    <h2>My Skills</h2>

                    <div className="preview-skill-categories">
                        {groupedSkills.length > 0 ? (
                            groupedSkills.map(group => (
                                <div
                                    className="preview-skill-category"
                                    key={group.category}
                                >
                                    <h3>{group.category}</h3>

                                    <div className="preview-skill-grid">
                                        {group.items.map((skill, index) => {
                                            const icon =
                                                skillIcons[skill.toLowerCase()];

                                            return (
                                                <div
                                                    className="preview-skill-item"
                                                    key={`${skill}-${index}`}
                                                >
                                                    {icon ? (
                                                        <img
                                                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}.svg`}
                                                            alt={`${skill} logo`}
                                                        />
                                                    ) : (
                                                        <span className="preview-skill-fallback">
                                                            {skill.charAt(0).toUpperCase()}
                                                        </span>
                                                    )}

                                                    <span>{skill}</span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>Your skills will appear here.</p>
                        )}
                    </div>
                </section>

                {/* Projects */}
                <section className="preview-content-section">
                    <h2>Featured Projects</h2>

                    <div className="preview-project-list">
                        {projects.length > 0 ? (
                            projects.map((project, index) => {

                                const projectImages = [
                                    ...new Set([
                                        project.image,
                                        ...(Array.isArray(project.images)
                                            ? project.images
                                            : []),
                                    ].filter(Boolean)),
                                ];

                                return (
                                    <article
                                        className="preview-project-card"
                                        key={project._id || index}
                                    >
                                        {/* Project screenshots */}
                                        {projectImages.length > 0 && (
                                            <div className="preview-project-gallery">

                                                <button
                                                    type="button"
                                                    className="preview-project-main-image"
                                                    onClick={() =>
                                                        setSelectedImage({
                                                            url: projectImages[0],
                                                            title: project.title,
                                                        })
                                                    }
                                                >
                                                    <img
                                                        src={projectImages[0]}
                                                        alt={`${project.title || "Project"} screenshot`}
                                                    />

                                                    <span>View screenshot ↗</span>
                                                </button>

                                                {projectImages.length > 1 && (
                                                    <div className="preview-project-thumbnails">
                                                        {projectImages.slice(1).map(
                                                            (image, imageIndex) => (
                                                                <button
                                                                    type="button"
                                                                    key={imageIndex}
                                                                    onClick={() =>
                                                                        setSelectedImage({
                                                                            url: image,
                                                                            title: project.title,
                                                                        })
                                                                    }
                                                                >
                                                                    <img
                                                                        src={image}
                                                                        alt={`${project.title || "Project"} screenshot ${imageIndex + 2}`}
                                                                    />
                                                                </button>
                                                            )
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Project information */}
                                        <div className="preview-project-info">

                                            <div className="preview-project-heading">
                                                {project.featured && (
                                                    <span className="preview-featured-badge">
                                                        ★ Featured Project
                                                    </span>
                                                )}

                                                <h3>
                                                    {project.title || "Project Title"}
                                                </h3>
                                            </div>

                                            <p>
                                                {project.description ||
                                                    "Project description will appear here."
                                                }
                                            </p>

                                            {project.technologies?.length > 0 && (
                                                <div className="preview-project-tech">
                                                    {project.technologies.map(
                                                        (technology, techIndex) => (
                                                            <span key={techIndex}>
                                                                {technology}
                                                            </span>
                                                        )
                                                    )}
                                                </div>
                                            )}

                                            <div className="preview-project-links">
                                                {project.github && (
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        GitHub ↗
                                                    </a>
                                                )}

                                                {project.liveDemo && (
                                                    <a
                                                        href={project.liveDemo}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        Live Demo ↗
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                );
                            })
                        ) : (
                            <p>Your added projects will appear here.</p>
                        )}
                    </div>
                </section>

                {/* Footer */}
                <footer className="preview-footer">
                    © {new Date().getFullYear()} {title || "Your Name"}
                </footer>

            </div>

            {/* Screenshot Modal */}
            {selectedImage && (
                <div
                    className="preview-image-modal"
                    onClick={() => setSelectedImage(null)}
                >
                    <div
                        className="preview-image-modal-content"
                        onClick={event => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            className="preview-image-modal-close"
                            onClick={() => setSelectedImage(null)}
                            aria-label="Close screenshot"
                        >
                            ×
                        </button>

                        <h3>{selectedImage.title}</h3>

                        <img
                            src={selectedImage.url}
                            alt={`${selectedImage.title} screenshot`}
                        />
                    </div>
                </div>
            )}

        </aside>
    );
}

export default BuilderPreview;
