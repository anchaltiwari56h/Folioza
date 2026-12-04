
import { useState } from "react";
import { uploadCertificateImage } from "../../../../services/api";

const initialForm = {
    name: "",
    issuingOrganization: "",
    issueDate: "",
    expirationDate: "",
    hasNoExpiration: false,
    credentialId: "",
    credentialUrl: "",
    skills: "",
    description: "",
};
const getInitialForm = (certification) => {
    if (!certification) return initialForm;

    return {
        name: certification.name || "",
        issuingOrganization: certification.issuingOrganization || "",
        issueDate: certification.issueDate || "",
        expirationDate: certification.expirationDate || "",
        hasNoExpiration: certification.hasNoExpiration || false,
        credentialId: certification.credentialId || "",
        credentialUrl: certification.credentialUrl || "",
        skills: certification.skills?.join(", ") || "",
        description: certification.description || "",
    };
};

function CertificationForm({ onSave, editingCertification, onCancel }) {
    
const [formData, setFormData] = useState(
    () => getInitialForm(editingCertification)
);
    const [certificateImage, setCertificateImage] = useState(
    editingCertification?.certificateImage || ""
        );
        const [uploading, setUploading] = useState(false);
        const [uploadError, setUploadError] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
            ...(name === "hasNoExpiration" && checked
                ? { expirationDate: "" }
                : {}),
        }));
    };

    const handleImageUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        setUploadError("Please select a valid image.");
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        setUploadError("Image size must be less than 5 MB.");
        return;
    }

    try {
        setUploading(true);
        setUploadError("");

        const imageUrl = await uploadCertificateImage(file);

        setCertificateImage(imageUrl);
    } catch (error) {
        setUploadError(error.message || "Image upload failed.");
    } finally {
        setUploading(false);
        e.target.value = "";
    }
};


    const handleSubmit = (e) => {
        e.preventDefault();

        const formattedData = {
            ...formData,
             certificateImage,
            skills: formData.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean),
            expirationDate: formData.hasNoExpiration
                ? ""
                : formData.expirationDate,
        };

        onSave(formattedData);
    };

    return (
        <form className="certification-form" onSubmit={handleSubmit}>
            <div className="certification-form-heading">
                <div>
                    <span>NEW CREDENTIAL</span>
                    <h3>
                        {editingCertification
                            ? "Update certification"
                            : "Add a certification"}
                    </h3>
                    <p>Give your professional achievements the spotlight.</p>
                </div>
            </div>

            {/* 01 — CERTIFICATE DETAILS */}
            <div className="certification-form-group">
                <h4>01 / CERTIFICATE DETAILS</h4>

                <div className="certification-form-grid">
                    <div className="certification-field full-width">
                        <label>Certificate name *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Google UX Design Professional Certificate"
                            required
                        />
                    </div>

                    <div className="certification-field full-width">
                        <label>Issuing organization *</label>
                        <input
                            type="text"
                            name="issuingOrganization"
                            value={formData.issuingOrganization}
                            onChange={handleChange}
                            placeholder="e.g. Google, Microsoft, Coursera"
                            required
                        />
                    </div>
                </div>
            </div>

            {/* 02 — VALIDITY */}
            <div className="certification-form-group">
                <h4>02 / CERTIFICATION TIMELINE</h4>

                <div className="certification-form-grid">
                    <div className="certification-field">
                        <label>Issue date</label>
                        <input
                            type="month"
                            name="issueDate"
                            value={formData.issueDate}
                            onChange={handleChange}
                        />
                    </div>

                    {!formData.hasNoExpiration && (
                        <div className="certification-field">
                            <label>Expiration date</label>
                            <input
                                type="month"
                                name="expirationDate"
                                value={formData.expirationDate}
                                onChange={handleChange}
                                min={formData.issueDate || undefined}
                            />
                        </div>
                    )}
                </div>

                <label className="certification-checkbox">
                    <input
                        type="checkbox"
                        name="hasNoExpiration"
                        checked={formData.hasNoExpiration}
                        onChange={handleChange}
                    />
                    <span>This certification does not expire</span>
                </label>
            </div>

            {/* 03 — CREDENTIAL */}
            <div className="certification-form-group">
                <h4>03 / VERIFICATION DETAILS</h4>

                <div className="certification-form-grid">
                    <div className="certification-field">
                        <label>Credential ID</label>
                        <input
                            type="text"
                            name="credentialId"
                            value={formData.credentialId}
                            onChange={handleChange}
                            placeholder="Enter credential ID"
                        />
                    </div>

                    <div className="certification-field">
                        <label>Credential URL</label>
                        <input
                            type="url"
                            name="credentialUrl"
                            value={formData.credentialUrl}
                            onChange={handleChange}
                            placeholder="https://example.com/certificate"
                        />
                    </div>
                </div>
            </div>

            {/* 04 — CERTIFICATE IMAGE */}
                <div className="certification-form-group">
                    <h4>04 / CERTIFICATE IMAGE</h4>

                    <div className="certification-field full-width">
                        <label>Upload your certificate</label>

                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={handleImageUpload}
                            disabled={uploading}
                        />

                        <small>PNG, JPG or WebP. Maximum size: 5 MB.</small>

                        {uploading && <p>Uploading certificate image...</p>}

                        {uploadError && <p className="certification-upload-error">{uploadError}</p>}

                        {certificateImage && (
                            <div className="certificate-image-preview">
                                <img src={certificateImage} alt="Certificate preview" />

                                <button
                                    type="button"
                                    onClick={() => setCertificateImage("")}
                                >
                                    Remove image
                                </button>
                            </div>
                        )}
                    </div>
                </div>

            {/* 05 — SKILLS */}
            <div className="certification-form-group">
                <h4>05 / SKILLS & KNOWLEDGE</h4>

                <div className="certification-field full-width">
                    <label>Skills gained</label>
                    <input
                        type="text"
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="React, UI Design, JavaScript..."
                    />
                    <small>Separate each skill with a comma.</small>
                </div>

                <div className="certification-field full-width">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Add a short overview of what this certification represents..."
                        rows="4"
                    />
                </div>
            </div>

            <div className="certification-form-actions">
                <button type="submit">
                    {editingCertification
                        ? "Save Changes"
                        : "Add Certification"}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default CertificationForm;
