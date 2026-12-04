
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

import { getPublicPortfolioUsername, sendContactMessage } from "../../services/api";

import "./portfolio.css";

function PublicPortfolio() {

    const { username, portfolioId } = useParams();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
   const [error, setError] = useState("");
   const [selectedImage, setSelectedImage] = useState(null);
    const [menuOpen, setMenuOpen] = useState(false);

   const [contactForm, setContactForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [sendingMessage, setSendingMessage] = useState(false);
    const [contactStatus, setContactStatus] = useState({
        type: "",
        message: "",
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setLoading(true);
                setError("");

                const result = await getPublicPortfolioUsername(
                    username,
                    portfolioId
                );

                setData(result);
            } catch (error) {
                console.error("Public portfolio error:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (username && portfolioId) {
            fetchProfile();
        }
    }, [username, portfolioId]);

    if (loading) {
        return (
            <main className="public-loading">
                Loading portfolio...
            </main>
        );
    }

    if (error || !data?.user || !data?.portfolio) {
        return (
            <main className="public-error">
                <h1>Portfolio Not Found</h1>
                <p>{error || "This portfolio is unavailable."}</p>
                <Link to="/explore">Explore portfolios</Link>
            </main>
        );
    }

    const { user, portfolio } = data;

    
const handleDownloadPortfolio = async () => {
    const element = document.getElementById("home");

    if (!element) return;

    try {
        element.classList.add("pdf-export");
        

    // Load PDF library only when the user downloads
    const { default: html2pdf } = await import("html2pdf.js");

        // Wait for fonts to finish loading
        await document.fonts.ready;

        // Wait for images to load and decode
        const images = Array.from(element.querySelectorAll("img"));

        await Promise.all(
            images.map(async (img) => {
                if (!img.complete) {
                    await new Promise((resolve) => {
                        img.addEventListener("load", resolve, { once: true });
                        img.addEventListener("error", resolve, { once: true });
                    });
                }

                if (img.decode) {
                    await img.decode().catch(() => {});
                }
            })
        );
  
        const options = {
            margin: 0,
            filename: `${user.name.replace(/\s+/g, "-")}-portfolio.pdf`,

            image: {
                type: "jpeg",
                quality: 0.98,
            },

            html2canvas: {
                scale: 2,
                useCORS: true,
                allowTaint: false,
                backgroundColor: "#f5f7ff",
                scrollY: 0,
                windowWidth: element.scrollWidth,
                windowHeight: element.scrollHeight,
                imageTimeout: 15000,
                logging: false,
            },

            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait",
            },

            pagebreak: {
                mode: ["css", "legacy"],
            },
        };

        await html2pdf()
            .set(options)
            .from(element)
            .save();

    } catch (error) {
        console.error("Portfolio PDF error:", error);
    } finally {
        element.classList.remove("pdf-export");
    }
};

  const handleSharePortfolio = async () => {
    const portfolioUrl = window.location.href;

    try {
        if (navigator.share) {
            await navigator.share({
                title: `${user.name}'s Portfolio`,
                url: portfolioUrl,
            });
        } else {
            await navigator.clipboard.writeText(portfolioUrl);
            alert("Portfolio link copied!");
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            console.error("Share error:", error);
        }
    }
};


    const profile = user.profile || {};

    const skills = Array.isArray(portfolio.skills)
        ? portfolio.skills
        : [];

    const projects = Array.isArray(portfolio.projects)
        ? portfolio.projects
        : [];

    const education = Array.isArray(portfolio.education)
    ? portfolio.education
    : [];

    const experience = Array.isArray(portfolio.experience)
        ? portfolio.experience
        : [];

    const certifications = Array.isArray(portfolio.certifications)
    ? portfolio.certifications
    : [];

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

const groupedSkills = Object.entries(skillCategories)
    .map(([category, categorySkills]) => ({
        category,
        items: skills.filter((skill) =>
            categorySkills.some(
                (item) => item.toLowerCase() === skill.trim().toLowerCase()
            )
        ),
    }))
    .filter((group) => group.items.length > 0);

        const otherSkills = skills.filter((skill) =>
            !Object.values(skillCategories).flat().some(
                (item) => item.toLowerCase() === skill.trim().toLowerCase()
            )
        );

        if (otherSkills.length > 0) {
            groupedSkills.push({
                category: "Other Skills",
                items: otherSkills,
            });
}
    const initials = user.name
        ?.split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    const socialLinks = [
        {
            label: "GitHub",
            url: profile.github,
            icon: "↗",
        },
        {
            label: "LinkedIn",
            url: profile.linkedin,
            icon: "↗",
        },
        {
            label: "Website",
            url: profile.website,
            icon: "↗",
        },
    ].filter((item) => item.url);

    const handleContactSubmit = async (event) => {
    event.preventDefault();

    setSendingMessage(true);
    setContactStatus({ type: "", message: "" });

    try {
        const result = await sendContactMessage(
            portfolioId,
            contactForm
        );

        setContactStatus({
            type: "success",
            message: result.message || "Message sent successfully!",
        });

        setContactForm({
            name: "",
            email: "",
            subject: "",
            message: "",
        });

    } catch (error) {
        setContactStatus({
            type: "error",
            message: error.message || "Unable to send your message.",
        });
    } finally {
        setSendingMessage(false);
    }
};

    return (
        <main
            className={`public-portfolio public-theme-${portfolio.theme || "developer"} `}
            id="home"
        >
            {/* NAVBAR */}

            

<nav className="public-navbar">
    <Link to="/" className="public-logo">
        folioza<span>.</span>
    </Link>

    {/* Desktop navigation */}
    <div className="public-nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#certifications">Certifications</a>
        <a href="#experience">Experience</a>
        <Link to={`/${username}/${portfolioId}/projects`}>
            Projects
        </Link>
        <a href="#contact">Contact</a>
    </div>

    <div className="public-nav-actions">
        <button
            type="button"
            className="public-share-btn"
            onClick={handleSharePortfolio}
            aria-label="Share portfolio"
        >
            {/* Keep your existing share SVG here */}
            <svg viewBox="0 0 24 24" width="19" height="19"
                fill="none" stroke="currentColor" strokeWidth="1.8"
                strokeLinecap="round" strokeLinejoin="round">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />
            </svg>
        </button>

        <a href="#contact" className="public-nav-cta">
            Let's Talk <span>↗</span>
        </a>

        {/* Mobile menu button */}
        <button
            type="button"
            className={`public-menu-toggle ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
        >
            <span></span>
            <span></span>
            <span></span>
        </button>
    </div>

    {/* Mobile drawer */}
    <div className={`public-mobile-drawer ${menuOpen ? "open" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
        <a href="#education" onClick={() => setMenuOpen(false)}>Education</a>
        <a href="#certifications" onClick={() => setMenuOpen(false)}>Certifications</a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>

        <Link
            to={`/${username}/${portfolioId}/projects`}
            onClick={() => setMenuOpen(false)}
        >
            Projects
        </Link>

        <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

        <button
            type="button"
            onClick={() => {
                setMenuOpen(false);
                handleSharePortfolio();
            }}
        >
            Share Portfolio ↗
        </button>
    </div>
</nav>

            {/* HERO */}

            <section className="public-hero">
                <div className="public-hero-content">

                    <span className="public-label">
                        <span className="hero-label-dot"></span>
                        {portfolio.category || "Personal Portfolio"}
                    </span>

                    <p className="public-hero-intro">
                        Hello, I'm
                    </p>

                    <h1 className="public-hero-name">
                        {user.name}
                        <span className="hero-name-dot">.</span>
                    </h1>

                    <h2 className="public-portfolio-title">
                        {portfolio.title}
                    </h2>

                    {portfolio.headline && (
                        <p className="public-hero-headline">
                            {portfolio.headline}
                        </p>
                    )}

                    {profile.bio && (
                        <p className="public-bio">
                            {profile.bio}
                        </p>
                    )}

                    {profile.location && (
                        <p className="public-location">
                            <span>⌖</span>
                            {profile.location}
                        </p>
                    )}

                    <div className="public-hero-actions">
                       <Link
                            to={`/${username}/${portfolioId}/projects`}
                            className="public-primary-btn"
                        >
                            Explore my work <span>↗</span>
                        </Link>

                        <a
                            href="#about"
                            className="public-secondary-btn"
                        >
                            More about me
                        </a>
                    </div>

                    {socialLinks.length > 0 && (
                        <div className="public-social-links">
                            {socialLinks.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {item.label}
                                    <span>{item.icon}</span>
                                </a>
                            ))}
                        </div>
                    )}
                </div>


                {/* PROFILE IMAGE */}

                <div className="public-hero-visual">
                    <div className="hero-image-decoration"></div>

                    <div className="public-avatar">
                        {profile.avatar ? (
                            <img
                                src={profile.avatar}
                                alt={`${user.name}'s profile`}
                            />
                        ) : (
                            initials || "U"
                        )}
                    </div>

                    <div className="hero-floating-text">
                        ✦ Welcome to my portfolio
                    </div>
                </div>
            </section>


            {/* ABOUT */}

            <section className="public-section" id="about">
                <span className="public-label">
                    GET TO KNOW ME
                </span>

                <h2>
                    A little about <span>me.</span>
                </h2>

                <p className="public-about-text">
                    {portfolio.about || "No introduction added yet."}
                </p>
            </section>


            {/* SKILLS */}

           <section className="public-section" id="skills">
    <span className="public-label">MY EXPERTISE</span>

    <h2>Skills & Technologies</h2>

    <p className="skills-description">
        Technologies and tools I use to bring ideas to life.
    </p>

    <div className="public-skills">
        {groupedSkills.length > 0 ? (
            groupedSkills.map((group) => (
                <div className="skill-category" key={group.category}>
                    <h3>{group.category}</h3>

                    <div className="skill-category-items">
                        {group.items.map((skill, index) => {
                            const icon = skillIcons[skill.toLowerCase()];

                            return (
                                <div
                                    className="skill-item"
                                    key={`${skill}-${index}`}
                                >
                                    {icon ? (
                                        <img
                                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${icon}.svg`}
                                            alt=""
                                            className="skill-icon"
                                            crossOrigin="anonymous"
                                            loading="eager"
                                        />
                                    ) : (
                                        <span className="skill-icon-fallback">
                                            {skill.charAt(0).toUpperCase()}
                                        </span>
                                    )}

                                    <span className="skill-name">
                                        {skill}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            ))
        ) : (
            <p>No skills added to this portfolio yet.</p>
        )}
    </div>
</section>
  

            {/* EDUCATION */}


            <section className="public-section" id="education">
                <span className="public-label">MY ACADEMIC JOURNEY</span>


            <h2>
            Education & <span>learning.</span>
            </h2>

            <p className="public-section-description">
            The knowledge, qualifications, and experiences behind my growth.
            </p>

            <div className="public-education-list">
            {education.length > 0 ? (
            education.map((item, index) => (
            <article className="public-education-card" key={item._id || index}>
            <div className="public-timeline-marker">ED</div>

            <div className="public-education-content">
            <div className="public-education-top">
            <div>
            <h3>{item.degree || "Academic Qualification"}</h3>
            <h4>{item.institution}</h4>
            </div>

            <span className="public-education-status">
            {item.currentlyStudying
            ? "Currently studying"
            : "Completed"}
            </span>
            </div>

            {item.fieldOfStudy && (
            <p className="public-education-field">
            {item.fieldOfStudy}
            </p>
            )}

            <div className="public-education-meta">
            {item.location && <span>{item.location}</span>}

            <span>
            {item.startDate || "Start date not set"} —{" "}
            {item.currentlyStudying
            ? "Present"
            : item.endDate || "End date not set"}
            </span>

            {item.grade && (
            <span>
            {item.grade} {item.gradeScale}
            </span>
            )}
            </div>

            {item.relevantCoursework?.length > 0 && (
            <div className="public-detail-group">
            <h5>RELEVANT COURSEWORK</h5>
            <div className="public-detail-tags">
            {item.relevantCoursework.map((course, i) => (
            <span key={i}>{course}</span>
            ))}
            </div>
            </div>
            )}

            {item.achievements?.length > 0 && (
            <div className="public-detail-group">
            <h5>ACHIEVEMENTS</h5>
            <div className="public-detail-tags">
            {item.achievements.map((achievement, i) => (
            <span key={i}>{achievement}</span>
            ))}
            </div>
            </div>
            )}

            {item.description && (
            <p className="public-education-description">
            {item.description}
            </p>
            )}

            {item.institutionWebsite && (
            <a
                                            href={item.institutionWebsite}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="public-detail-link"
                                        >
            Visit institution ↗
            </a>
            )}
            </div>
            </article>
            ))
            ) : (
            <p>No education details added yet.</p>
            )}
            </div>

            </section>
            


           
            {/* EXPERIENCE */}


            <section className="public-section" id="experience">
                <span className="public-label">WHERE I'VE BEEN</span>


            <h2>
            Experience & <span>impact.</span>
            </h2>

            <p className="public-section-description">
            The roles, collaborations, and work that shaped my professional journey.
            </p>

            <div className="public-experience-list">
            {experience.length > 0 ? (
            experience.map((item, index) => (
            <article className="public-experience-card" key={item._id || index}>
            <div className="public-timeline-marker">EX</div>

            <div className="public-experience-content">
            <div className="public-experience-top">
            <div>
            <h3>{item.position}</h3>
            <h4>{item.company}</h4>
            </div>

            <span className="public-experience-status">
            {item.currentlyWorking
            ? "Currently working"
            : "Past experience"}
            </span>
            </div>

            <div className="public-experience-meta">
            {item.employmentType && <span>{item.employmentType}</span>}
            {item.workMode && <span>{item.workMode}</span>}
            {item.location && <span>{item.location}</span>}

            <span>
            {item.startDate || "Start date not set"} —{" "}
            {item.currentlyWorking
            ? "Present"
            : item.endDate || "End date not set"}
            </span>
            </div>

            {item.technologies?.length > 0 && (
            <div className="public-detail-group">
            <h5>TOOLS & TECHNOLOGIES</h5>
            <div className="public-detail-tags">
            {item.technologies.map((tech, i) => (
            <span key={i}>{tech}</span>
            ))}
            </div>
            </div>
            )}

            {item.achievements?.length > 0 && (
            <div className="public-detail-group">
            <h5>KEY ACHIEVEMENTS</h5>
            <ul className="public-experience-achievements">
            {item.achievements.map((achievement, i) => (
            <li key={i}>{achievement}</li>
            ))}
            </ul>
            </div>
            )}

            {item.description && (
            <p className="public-experience-description">
            {item.description}
            </p>
            )}

            {item.companyWebsite && (
            <a
                                            href={item.companyWebsite}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="public-detail-link"
                                        >
            Visit company ↗
            </a>
            )}
            </div>
            </article>
            ))
            ) : (
            <p>No experience details added yet.</p>
            )}
            </div>

            </section>

             {/* CERTIFICATIONS */}

<section className="public-section" id="certifications">
    <span className="public-label">PROOF OF LEARNING</span>

    <h2>
        Certifications & <span>achievements.</span>
    </h2>

    <p className="public-section-description">
        Credentials, accomplishments, and skills I've developed along the way.
    </p>

    <div className="public-certifications-list">
        {certifications.length > 0 ? (
            certifications.map((item, index) => (
                <article
                    className="public-certification-card"
                    key={item._id || index}
                >
                    {item.certificateImage && (
                        <button
                            type="button"
                            className="public-certification-image"
                            onClick={() =>
                                setSelectedImage({
                                    url: item.certificateImage,
                                    title: item.name,
                                })
                            }
                            aria-label={`View ${item.name} certificate`}
                        >
                            <img
                                src={item.certificateImage}
                                alt={`${item.name} certificate`}
                                loading="lazy"
                            />
                            <span>View Certificate ↗</span>
                        </button>
                    )}

                    <div className="public-certification-content">
                        <span className="public-certification-number">
                            CERTIFICATION {String(index + 1).padStart(2, "0")}
                        </span>

                        <h3>{item.name}</h3>

                        {item.issuingOrganization && (
                            <h4>{item.issuingOrganization}</h4>
                        )}

                        <div className="public-certification-meta">
                            {item.issueDate && (
                                <span>Issued: {item.issueDate}</span>
                            )}

                            {!item.hasNoExpiration && item.expirationDate && (
                                <span>Expires: {item.expirationDate}</span>
                            )}
                        </div>

                        {item.credentialId && (
                            <p className="public-certification-id">
                                Credential ID: {item.credentialId}
                            </p>
                        )}

                        {item.description && (
                            <p className="public-certification-description">
                                {item.description}
                            </p>
                        )}

                        {item.skills?.length > 0 && (
                            <div className="public-detail-group">
                                <h5>SKILLS COVERED</h5>

                                <div className="public-detail-tags">
                                    {item.skills.map((skill, i) => (
                                        <span key={i}>{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {item.credentialUrl && (
                            <a
                                href={item.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="public-detail-link"
                            >
                                View Credential ↗
                            </a>
                        )}
                    </div>
                </article>
            ))
        ) : (
            <p>No certifications added to this portfolio yet.</p>
        )}
    </div>
</section>
    


           
{/* PROJECTS */}

<section className="public-section" id="projects">
    <span className="public-label">
        SELECTED WORK
    </span>

    <h2>
        Things I've <span>built.</span>
    </h2>

    <p className="public-section-description">
        A selection of projects, experiments and ideas.
    </p>

    <div className="public-projects">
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
                        className="public-project-card"
                        key={project._id || index}
                    >
                        {/* Project image gallery */}

                        {projectImages.length > 0 && (
                            <div className="public-project-gallery">

                                <button
                                    type="button"
                                    className="public-project-main-image"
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

                                    <span>View project image ↗</span>
                                </button>

                                {projectImages.length > 1 && (
                                    <div className="public-project-thumbnails">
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

                        <div className="public-project-info">

                            <div className="project-card-top">
                                <span className="project-number">
                                    PROJECT {String(index + 1).padStart(2, "0")}
                                </span>

                                <span className="project-arrow">↗</span>
                            </div>

                            {project.featured && (
                                <span className="public-featured-badge">
                                    ★ Featured Project
                                </span>
                            )}

                            <h3>
                                {project.title || "Untitled Project"}
                            </h3>

                            <p>
                                {project.description ||
                                    "No project description added yet."}
                            </p>

                            {project.technologies?.length > 0 && (
                                <div className="project-technologies">
                                    {project.technologies.map((tech, i) => (
                                        <span key={`${tech}-${i}`}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="project-links">
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        GitHub ↗
                                    </a>
                                )}

                                {project.liveDemo && (
                                    <a
                                        href={project.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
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
            <p>No projects added to this portfolio yet.</p>
        )}
    </div>
</section>



           
{/* CONTACT */}

<section className="public-section" id="contact">
   <span className="public-label">
            LET'S CONNECT
        </span>

        <h2>
            Let's start a <span>conversation.</span>
        </h2>

        <p className="public-about-text">
            Open to job opportunities, internships, freelance projects,
            collaborations, or simply having a meaningful conversation?
            Feel free to reach out. I'd love to hear from you.
        </p>
         
<div className="public-contact-details">

    {profile.contactEmail && (
        <a
            href={`mailto:${profile.contactEmail}`}
            className="public-contact-detail"
        >
            <span className="contact-detail-icon">✉</span>
            <div>
                <span>Email</span>
                <strong>{profile.contactEmail}</strong>
            </div>
        </a>
    )}

    {profile.phone && (
        <a
            href={`tel:${profile.phone}`}
            className="public-contact-detail"
        >
            <span className="contact-detail-icon">☎</span>
            <div>
                <span>Phone</span>
                <strong>{profile.phone}</strong>
            </div>
        </a>
    )}

    {profile.location && (
        <div className="public-contact-detail">
            <span className="contact-detail-icon">⌖</span>
            <div>
                <span>Location</span>
                <strong>{profile.location}</strong>
            </div>
        </div>
    )}

    {profile.linkedin && (
        <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="public-contact-detail"
        >
            <span className="contact-detail-icon linkedin-icon">in</span>
            <div>
                <span>LinkedIn</span>
                <strong>Connect professionally ↗</strong>
            </div>
        </a>
    )}

</div>


    <div className="contact-social-links">
        {profile.linkedin && (
            <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="public-primary-btn"
            >
                Connect on LinkedIn ↗
            </a>
        )}

        {profile.website && (
            <a
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
                className="public-secondary-btn"
            >
                Visit my website ↗
            </a>
        )}

        {profile.github && (
            <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="public-secondary-btn"
            >
                Find me on GitHub ↗
            </a>
        )}
    </div>

    <div className="public-contact-form-wrapper">
        <div className="public-contact-form-heading">
            <span className="public-label">GET IN TOUCH</span>
            <h3>Send me a message.</h3>
            <p>
                Fill in the details below. Your message will be
                delivered directly to my email.
            </p>
        </div>

        <form
            className="public-contact-form"
            onSubmit={handleContactSubmit}
        >
            <div className="contact-form-row">
                <div className="contact-form-group">
                    <label htmlFor="contact-name">Your name</label>
                    <input
                        id="contact-name"
                        type="text"
                        placeholder="Enter your name"
                        value={contactForm.name}
                        onChange={(e) =>
                            setContactForm({
                                ...contactForm,
                                name: e.target.value,
                            })
                        }
                        maxLength={60}
                        required
                    />
                </div>

                <div className="contact-form-group">
                    <label htmlFor="contact-email">Email address</label>
                    <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        value={contactForm.email}
                        onChange={(e) =>
                            setContactForm({
                                ...contactForm,
                                email: e.target.value,
                            })
                        }
                        maxLength={254}
                        required
                    />
                </div>
            </div>

            <div className="contact-form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                    id="contact-subject"
                    type="text"
                    placeholder="What's this regarding?"
                    value={contactForm.subject}
                    onChange={(e) =>
                        setContactForm({
                            ...contactForm,
                            subject: e.target.value,
                        })
                    }
                    maxLength={120}
                    required
                />
            </div>

            <div className="contact-form-group">
                <label htmlFor="contact-message">Your message</label>
                <textarea
                    id="contact-message"
                    placeholder="Write your message here..."
                    rows={6}
                    value={contactForm.message}
                    onChange={(e) =>
                        setContactForm({
                            ...contactForm,
                            message: e.target.value,
                        })
                    }
                    maxLength={5000}
                    required
                />
            </div>

            {contactStatus.message && (
                <p
                    className={`contact-form-status ${contactStatus.type}`}
                    role="status"
                >
                    {contactStatus.message}
                </p>
            )}

            <button
                type="submit"
                className="public-primary-btn contact-submit-btn"
                disabled={sendingMessage}
            >
                {sendingMessage ? "Sending..." : "Send Message ↗"}
            </button>
        </form>
    </div>
</section>

            <div className="portfolio-download-wrapper">
                <button
                    type="button"
                    className="public-nav-cta portfolio-download-btn"
                    onClick={handleDownloadPortfolio}
                >
                    Download Portfolio ↓
                </button>
                <button
                type="button"
                className="public-nav-cta portfolio-share-btn"
                onClick={handleSharePortfolio}
            >
                Share Portfolio ↗
            </button>
            </div>

            


            {/* FOOTER */}

            <footer className="public-footer">
                <Link to="/" className="public-logo">
                    folioza<span>.</span>
                </Link>

                <p>
                    Designed and published with Folioza.
                </p>

                <span>
                    © {new Date().getFullYear()} {user.name}
                </span>

                <a href="#home" className="back-to-top">
                    Back to top ↑
                </a>
            </footer>


{/* PROJECT IMAGE MODAL */}

{selectedImage && (
    <div
        className="public-image-modal"
        onClick={() => setSelectedImage(null)}
    >
        <div
            className="public-image-modal-content"
            onClick={(event) => event.stopPropagation()}
        >
            <button
                type="button"
                className="public-image-modal-close"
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

        </main>
    );
}

export default PublicPortfolio;
