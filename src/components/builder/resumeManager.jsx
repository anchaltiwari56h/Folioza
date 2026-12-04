
import { useRef, useState } from "react";
import { uploadResume } from "../../services/api";
import "./resumeManager.css";

function ResumeManager({ portfolio ,  onResumeUploaded}) {
    const fileInputRef = useRef(null);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const resume = portfolio?.resume;

    const handleUpload = async (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        setError("");
        setSuccess("");

        if (file.type !== "application/pdf") {
            setError("Please select a PDF file.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("File size must be below 5 MB.");
            event.target.value = "";
            return;
        }

        try {
            setLoading(true);
            
            const data = await uploadResume(portfolio._id, file);

            onResumeUploaded?.(data.resume);

            setSuccess("Resume uploaded successfully!");
        } catch (err) {
            setError(err.message || "Resume upload failed.");
        } finally {
            setLoading(false);
            event.target.value = "";
        }
    };

    return (
        <section className="resume-manager">
            <div className="resume-manager-heading">
                <div>
                    <h2>Resume</h2>
                    <p>Upload a PDF resume for this portfolio.</p>
                </div>
            </div>

            {resume?.url ? (
                <div className="resume-current">
                    <div className="resume-file-icon">PDF</div>

                    <div className="resume-file-details">
                        <strong>{resume.fileName || "My Resume.pdf"}</strong>
                        <span>Resume uploaded</span>
                    </div>

                    <a
                        href={resume.url}
                        target="_blank"
                        rel="noreferrer"
                    >
                        View
                    </a>
                </div>
            ) : (
                <div className="resume-empty">
                    <div className="resume-upload-icon">↑</div>
                    <strong>No resume uploaded yet</strong>
                    <p>Choose a PDF file to add your resume.</p>
                </div>
            )}

            <button
                type="button"
                className="resume-upload-button"
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
            >
                {loading
                    ? "Uploading..."
                    : resume?.url
                        ? "Replace Resume"
                        : "Upload Resume"}
            </button>

            <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleUpload}
                hidden
            />

            {error && <p className="resume-message error">{error}</p>}
            {success && <p className="resume-message success">{success}</p>}

            <small>PDF only · Maximum file size: 5 MB</small>
        </section>
    );
}

export default ResumeManager;
