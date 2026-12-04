
import { useState } from "react";

 const getInitialForm = (experience) => {
    if (!experience) return initialForm;

    return {
        company: experience.company || "",
        position: experience.position || "",
        employmentType: experience.employmentType || "Full-time",
        workMode: experience.workMode || "",
        location: experience.location || "",
        startDate: experience.startDate || "",
        endDate: experience.endDate || "",
        currentlyWorking: experience.currentlyWorking || false,
        technologies: experience.technologies?.join(", ") || "",
        achievements: experience.achievements?.join(", ") || "",
        description: experience.description || "",
        companyWebsite: experience.companyWebsite || "",
    };
};

const initialForm = {
    company: "",
    position: "",
    employmentType: "Full-time",
    workMode: "",
    location: "",
    startDate: "",
    endDate: "",
    currentlyWorking: false,
    technologies: "",
    achievements: "",
    description: "",
    companyWebsite: "",
};

function ExperienceForm({ onSave, editingExperience, onCancel }) {

    const [form, setForm] = useState(
    () => getInitialForm(editingExperience)
);


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
            ...(name === "currentlyWorking" && checked
                ? { endDate: "" }
                : {}),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = {
            ...form,
            technologies: form.technologies
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
            achievements: form.achievements
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
        };

        onSave(formData);
    };

    return (
        <form className="experience-form" onSubmit={handleSubmit}>
            <div className="experience-form-heading">
                <span>YOUR PROFESSIONAL STORY</span>
                <h3>
                    {editingExperience
                        ? "Refine your experience"
                        : "Add a new experience"}
                </h3>
                <p>Highlight the roles, skills, and impact that shaped your journey.</p>
            </div>

            {/* 01 — THE BASICS */}
            <section className="experience-form-section">
                <div className="experience-section-heading">
                    <span>01 / THE BASICS</span>
                    <h4>Where did you make an impact?</h4>
                </div>

                <div className="experience-form-grid">
                    <div className="experience-field">
                        <label>Company / Organization *</label>
                        <input
                            name="company"
                            value={form.company}
                            onChange={handleChange}
                            placeholder="e.g. Google, Freelance, Your own venture"
                            required
                        />
                    </div>

                    <div className="experience-field">
                        <label>Job Title / Position *</label>
                        <input
                            name="position"
                            value={form.position}
                            onChange={handleChange}
                            placeholder="e.g. Frontend Developer"
                            required
                        />
                    </div>

                    <div className="experience-field">
                        <label>Employment Type</label>
                        <select
                            name="employmentType"
                            value={form.employmentType}
                            onChange={handleChange}
                        >
                            <option>Full-time</option>
                            <option>Part-time</option>
                            <option>Internship</option>
                            <option>Freelance</option>
                            <option>Contract</option>
                            <option>Self-employed</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="experience-field">
                        <label>Work Mode</label>
                        <select
                            name="workMode"
                            value={form.workMode}
                            onChange={handleChange}
                        >
                            <option value="">Select work mode</option>
                            <option>On-site</option>
                            <option>Remote</option>
                            <option>Hybrid</option>
                        </select>
                    </div>

                    <div className="experience-field full-width">
                        <label>Location</label>
                        <input
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                            placeholder="e.g. Lucknow, India"
                        />
                    </div>
                </div>
            </section>

            {/* 02 — TIMELINE */}
            <section className="experience-form-section">
                <div className="experience-section-heading">
                    <span>02 / TIMELINE</span>
                    <h4>Your professional timeline</h4>
                </div>

                <div className="experience-form-grid">
                    <div className="experience-field">
                        <label>Start Date</label>
                        <input
                            type="month"
                            name="startDate"
                            value={form.startDate}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="experience-field">
                        <label>End Date</label>
                        <input
                            type="month"
                            name="endDate"
                            value={form.endDate}
                            onChange={handleChange}
                            disabled={form.currentlyWorking}
                        />
                    </div>
                </div>

                <label className="experience-current">
                    <input
                        type="checkbox"
                        name="currentlyWorking"
                        checked={form.currentlyWorking}
                        onChange={handleChange}
                    />
                    I currently work here
                </label>
            </section>

            {/* 03 — PROFESSIONAL IMPACT */}
            <section className="experience-form-section">
                <div className="experience-section-heading">
                    <span>03 / PROFESSIONAL IMPACT</span>
                    <h4>Make your impact visible</h4>
                    <p>Show the tools you used and the value you brought.</p>
                </div>

                <div className="experience-field">
                    <label>Technologies & Tools</label>
                    <input
                        name="technologies"
                        value={form.technologies}
                        onChange={handleChange}
                        placeholder="e.g. React, Node.js, MongoDB"
                    />
                    <small>Separate each skill with a comma.</small>
                </div>

                <div className="experience-field">
                    <label>Key Achievements</label>
                    <textarea
                        name="achievements"
                        value={form.achievements}
                        onChange={handleChange}
                        placeholder="e.g. Built a responsive dashboard, improved page performance..."
                    />
                    <small>Separate each achievement with a comma.</small>
                </div>
            </section>

            {/* 04 — EXTRA DETAILS */}
            <details className="experience-form-section experience-optional-section">
                <summary>
                    <div>
                        <span>04 / EXTRA DETAILS</span>
                        <h4>Add a little more context</h4>
                    </div>
                    <span className="experience-expand-icon">+</span>
                </summary>

                <div className="experience-field">
                    <label>Company Website</label>
                    <input
                        type="url"
                        name="companyWebsite"
                        value={form.companyWebsite}
                        onChange={handleChange}
                        placeholder="https://example.com"
                    />
                </div>

                <div className="experience-field">
                    <label>Role Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Describe your responsibilities, projects, and contributions..."
                    />
                </div>
            </details>

            <div className="experience-form-actions">
                <button type="submit">
                    {editingExperience ? "Save Changes" : "Add Experience"}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    );
}

export default ExperienceForm;
