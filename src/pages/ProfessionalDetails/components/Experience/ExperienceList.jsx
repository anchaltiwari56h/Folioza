
function ExperienceList({ experience = [], onEdit, onDelete }) {
    if (!experience.length) {
        return (
            <div className="experience-empty">
                <h3>Your professional story starts here ✦</h3>
                <p>Add your experience and showcase the impact you've made.</p>
            </div>
        );
    }

    return (
        <div className="experience-list">
            {experience.map((item, index) => (
                <article className="experience-card" key={item._id || index}>
                    <div className="experience-card-main">

                        <div className="experience-card-top">
                            <div className="experience-card-icon">
                                <span>EX</span>
                            </div>

                            <div className="experience-card-title">
                                <h3>{item.position}</h3>
                                <h4>{item.company}</h4>
                            </div>

                            <span className="experience-status">
                                {item.currentlyWorking ? "Currently working" : "Past experience"}
                            </span>
                        </div>

                        <div className="experience-card-meta">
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
                            <div className="experience-card-detail">
                                <h5>TOOLS & TECHNOLOGIES</h5>
                                <div className="experience-tags">
                                    {item.technologies.map((tech, i) => (
                                        <span key={i}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {item.achievements?.length > 0 && (
                            <div className="experience-card-detail">
                                <h5>KEY ACHIEVEMENTS</h5>
                                <ul className="experience-achievements">
                                    {item.achievements.map((achievement, i) => (
                                        <li key={i}>{achievement}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {item.description && (
                            <p className="experience-card-description">
                                {item.description}
                            </p>
                        )}

                        {item.companyWebsite && (
                            <a
                                className="experience-company-link"
                                href={item.companyWebsite}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visit company ↗
                            </a>
                        )}
                    </div>

                    <div className="experience-card-actions">
                        <button onClick={() => onEdit(item)}>Edit</button>
                        <button
                            className="experience-delete-button"
                            onClick={() => onDelete(item._id)}
                        >
                            Delete
                        </button>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default ExperienceList;
