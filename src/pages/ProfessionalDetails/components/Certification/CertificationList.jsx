
function CertificationList({ certifications = [], onEdit, onDelete }) {
    if (!certifications.length) {
        return (
            <div className="certification-empty">
                <div className="certification-empty-icon">✦</div>
                <h3>Your achievements deserve the spotlight.</h3>
                <p>
                    Add your certifications and showcase the skills
                    you've worked hard to develop.
                </p>
            </div>
        );
    }

    return (
        <div className="certification-list">
            {certifications.map((item, index) => (
                <article
                    className="certification-card"
                    key={item._id || index}
                >
                    <div className="certification-card-main">
                        <div className="certification-card-top">
                         {item.certificateImage && (
                            <div className="certification-card-image">
                                <img
                                    src={item.certificateImage}
                                    alt={`${item.name} certificate`}
                                    loading="lazy"
                                />
                            </div>
                        )}
                            <div className="certification-card-icon">
                                <span>CR</span>
                            </div>

                            <div className="certification-card-title">
                                <h3>{item.name}</h3>
                                <h4>{item.issuingOrganization}</h4>
                            </div>
                        </div>

                        <div className="certification-card-meta">
                            {item.issueDate && (
                                <span>Issued {item.issueDate}</span>
                            )}

                            {item.hasNoExpiration ? (
                                <span>No expiration</span>
                            ) : item.expirationDate ? (
                                <span>Expires {item.expirationDate}</span>
                            ) : null}
                        </div>

                        {item.credentialId && (
                            <div className="certification-credential">
                                <span> CREDENTIAL ID </span>
                                <strong>{item.credentialId}</strong>
                            </div>
                        )}

                        {item.skills?.length > 0 && (
                            <div className="certification-card-detail">
                                <h5>SKILLS VALIDATED</h5>

                                <div className="certification-tags">
                                    {item.skills.map((skill, i) => (
                                        <span key={i}>{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {item.description && (
                            <p className="certification-card-description">
                                {item.description}
                            </p>
                        )}

                        {item.credentialUrl && (
                            <a
                                className="certification-credential-link"
                                href={item.credentialUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                View credential ↗
                            </a>
                        )}
                    </div>

                    <div className="certification-card-actions">
                        <button onClick={() => onEdit(item)}>
                            Edit
                        </button>

                        <button
                            className="certification-delete-button"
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

export default CertificationList;
