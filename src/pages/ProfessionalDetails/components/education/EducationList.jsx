
function EducationList({ education, onEdit, onDelete }) {
    if (!education.length) {
        return (
            <div className="education-empty">
                <h3>Your academic journey starts here ✦</h3>
                <p>Add your education and let your achievements speak.</p>
            </div>
        );
    }

    return (
        <div className="education-list">
            {education.map((item, index) => (
                <article className="education-card" key={item._id || index}>
                    <div className="education-card-main">

                        <div className="education-card-top">
                            <div className="education-card-icon">
                                <span>ED</span>
                            </div>

                            <div className="education-card-title">
                                <h3>{item.degree}</h3>
                                <h4>{item.institution}</h4>
                            </div>

                            <span className="education-status">
                                {item.currentlyStudying ? "Currently studying" : "Completed"}
                            </span>
                        </div>

                        <div className="education-card-meta">
                            {item.fieldOfStudy && (
                                <span>{item.fieldOfStudy}</span>
                            )}

                            {item.location && (
                                <span>{item.location}</span>
                            )}

                            <span>
                                {item.startDate || "Start date not set"} —{" "}
                                {item.currentlyStudying
                                    ? "Present"
                                    : item.endDate || "End date not set"}
                            </span>
                        </div>

                        {item.grade && (
                            <div className="education-grade">
                                <span>Academic score</span>
                                <strong>
                                    {item.grade} {item.gradeScale}
                                </strong>
                            </div>
                        )}

                        {item.relevantCoursework?.length > 0 && (
                            <div className="education-card-detail">
                                <h5>COURSEWORK</h5>
                                <div className="education-tags">
                                    {item.relevantCoursework.map((course, i) => (
                                        <span key={i}>{course}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {item.achievements?.length > 0 && (
                            <div className="education-card-detail">
                                <h5>ACHIEVEMENTS</h5>
                                <div className="education-tags">
                                    {item.achievements.map((achievement, i) => (
                                        <span key={i}>{achievement}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {item.description && (
                            <p className="education-card-description">
                                {item.description}
                            </p>
                        )}

                        {item.institutionWebsite && (
                            <a
                                className="education-institution-link"
                                href={item.institutionWebsite}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visit institution ↗
                            </a>
                        )}
                    </div>

                    <div className="education-card-actions">
                        <button onClick={() => onEdit(item)}>
                            Edit
                        </button>

                        <button
                            className="education-delete-button"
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

export default EducationList;
