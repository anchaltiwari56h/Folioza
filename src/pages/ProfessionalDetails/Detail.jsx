
import { useEffect, useState } from "react"
import { getMyPortfolio, updatePortfolio } from "../../services/api";
import Education from "./components/education/Education";
import "./Detail.css";
import Experience from "./components/Experience/Experience";
import Certification from "./components/Certification/Certification";

function ProfessionalDetails() {
    const [activeTab, setActiveTab] = useState("education");
    const [portfolios, setPortfolios] = useState([]);
    const [selectedPortfolioId, setSelectedPortfolioId] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadPortfolios = async () => {
            try {
                const response = await getMyPortfolio();

                const items = response.portfolios || [];

                setPortfolios(items);

                if (items.length > 0) {
                    setSelectedPortfolioId(items[0]._id);
                }
            } catch (err) {
                setError(err.message || "Unable to load portfolios.");
            } finally {
                setLoading(false);
            }
        };

        loadPortfolios();
    }, []);

    const selectedPortfolio = portfolios.find(
        portfolio => portfolio._id === selectedPortfolioId
    );

    const handleSaveEducation = async (formData, editingId) => {
        if (!selectedPortfolio) return;

        try {
            setSaving(true);
            setError("");

            const currentEducation = selectedPortfolio.education || [];

            const updatedEducation = editingId
                ? currentEducation.map(item =>
                    item._id === editingId
                        ? { ...formData, _id: editingId }
                        : item
                )
                : [...currentEducation, formData];

            const response = await updatePortfolio(
                selectedPortfolioId,
                { education: updatedEducation }
            );

            const updated = response.portfolio;

            setPortfolios(prev =>
                prev.map(item =>
                    item._id === selectedPortfolioId ? updated : item
                )
            );

        } catch (err) {
            setError(err.message || "Unable to save education.");
        } finally {
            setSaving(false);
        }
    };

    const handleDeleteEducation = async (educationId) => {
        if (!selectedPortfolio) return;

        try {
            setError("");

            const updatedEducation = (
                selectedPortfolio.education || []
            ).filter(item => item._id !== educationId);

            const response = await updatePortfolio(
                selectedPortfolioId,
                { education: updatedEducation }
            );

            const updated = response.portfolio;

            setPortfolios(prev =>
                prev.map(item =>
                    item._id === selectedPortfolioId ? updated : item
                )
            );

        } catch (err) {
            setError(err.message || "Unable to delete education.");
        }
    };

    if (loading) {
        return <div className="professional-details">Loading...</div>;
    }

const handleSaveExperience = async (formData, editingId) => {
    if (!selectedPortfolio) return;

    try {
        setSaving(true);
        setError("");

        const currentExperience = selectedPortfolio.experience || [];

        const updatedExperience = editingId
            ? currentExperience.map(item =>
                item._id === editingId
                    ? { ...formData, _id: editingId }
                    : item
            )
            : [...currentExperience, formData];

        const response = await updatePortfolio(
            selectedPortfolioId,
            { experience: updatedExperience }
        );

        const updated = response.portfolio;

        setPortfolios(prev =>
            prev.map(item =>
                item._id === selectedPortfolioId ? updated : item
            )
        );

    } catch (err) {
        setError(err.message || "Unable to save experience.");
    } finally {
        setSaving(false);
    }
};

  const handleDeleteExperience = async (experienceId) => {
    if (!selectedPortfolio) return;

    try {
        setError("");

        const updatedExperience = (
            selectedPortfolio.experience || []
        ).filter(item => item._id !== experienceId);

        const response = await updatePortfolio(
            selectedPortfolioId,
            { experience: updatedExperience }
        );

        const updated = response.portfolio;

        setPortfolios(prev =>
            prev.map(item =>
                item._id === selectedPortfolioId ? updated : item
            )
        );

    } catch (err) {
        setError(err.message || "Unable to delete experience.");
    }
};

  const handleSaveCertification = async (formData, editingId) => {
    if (!selectedPortfolio) return;

    try {
        setSaving(true);
        setError("");

        const currentCertifications = selectedPortfolio.certifications || [];

        const updatedCertifications = editingId
            ? currentCertifications.map(item =>
                item._id === editingId
                    ? { ...formData, _id: editingId }
                    : item
            )
            : [...currentCertifications, formData];

        const response = await updatePortfolio(
            selectedPortfolioId,
            { certifications: updatedCertifications }
        );

        const updated = response.portfolio;

        setPortfolios(prev =>
            prev.map(item =>
                item._id === selectedPortfolioId ? updated : item
            )
        );

    } catch (err) {
        setError(err.message || "Unable to save certification.");
    } finally {
        setSaving(false);
    }
};

  const handleDeleteCertification = async (certificationId) => {
    if (!selectedPortfolio) return;

    try {
        setError("");

        const updatedCertifications = (
            selectedPortfolio.certifications || []
        ).filter(item => item._id !== certificationId);

        const response = await updatePortfolio(
            selectedPortfolioId,
            { certifications: updatedCertifications }
        );

        const updated = response.portfolio;

        setPortfolios(prev =>
            prev.map(item =>
                item._id === selectedPortfolioId ? updated : item
            )
        );

    } catch (err) {
        setError(err.message || "Unable to delete certification.");
    }
};


    return (
        <div className="professional-details">

            <div className="professional-header">
                <h1>Professional Details</h1>
                <p>
                    Showcase your educational background and professional journey.
                </p>
            </div>

            {portfolios.length > 0 && (
                <div className="professional-portfolio-select">
                    <label>Select Portfolio</label>

                    <select
                        value={selectedPortfolioId}
                        onChange={e => setSelectedPortfolioId(e.target.value)}
                    >
                        {portfolios.map(portfolio => (
                            <option key={portfolio._id} value={portfolio._id}>
                                {portfolio.title}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {error && (
                <div className="professional-error">
                    {error}
                </div>
            )}

            {portfolios.length === 0 ? (
                <p>Create a portfolio first to add professional details.</p>
            ) : (
                <>
                    <div className="professional-tabs">
                        <button
                            className={activeTab === "education" ? "active" : ""}
                            onClick={() => setActiveTab("education")}
                        >
                            Education
                        </button>

                        <button
                            className={activeTab === "experience" ? "active" : ""}
                            onClick={() => setActiveTab("experience")}
                        >
                            Experience
                        </button>

                        <button
                            className={activeTab === "certification" ? "active" : ""}
                            onClick={() => setActiveTab("certification")}
                        >
                            Certification
                        </button>
                    </div>

                    <div className="professional-content">
                       {saving && <p>Saving changes...</p>}

                                {activeTab === "education" && (
                                    <Education
                                        education={selectedPortfolio?.education || []}
                                        onSave={handleSaveEducation}
                                        onDelete={handleDeleteEducation}
                                    />
                                )}

                                {activeTab === "experience" && (
                                    <Experience
                                        experience={selectedPortfolio?.experience || []}
                                        onSave={handleSaveExperience}
                                        onDelete={handleDeleteExperience}
                                    />
                                )}

                                {activeTab === "certification" && (
                                    <Certification
                                        certifications={selectedPortfolio?.certifications || []}
                                        onSave={handleSaveCertification}
                                        onDelete={handleDeleteCertification}
                                    />
                                )}
                    </div>
                </>
            )}

        </div>
    );
}

export default ProfessionalDetails;
