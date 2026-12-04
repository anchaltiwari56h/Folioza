
import { useState } from "react";

const initialForm = {
    institution: "",
    degree: "",
    fieldOfStudy: "",
    location: "",
    startDate: "",
    endDate: "",
    currentlyStudying: false,
    grade: "",
    gradeScale: "",
    relevantCoursework: "",
    achievements: "",
    description: "",
    institutionWebsite: "",
};

const getInitialForm = (education) => {
    if (!education) return initialForm;

    return {
        institution: education.institution || "",
        degree: education.degree || "",
        fieldOfStudy: education.fieldOfStudy || "",
        location: education.location || "",
        startDate: education.startDate || "",
        endDate: education.endDate || "",
        currentlyStudying: education.currentlyStudying || false,
        grade: education.grade || "",
        gradeScale: education.gradeScale || "",
        relevantCoursework: education.relevantCoursework?.join(", ") || "",
        achievements: education.achievements?.join(", ") || "",
        description: education.description || "",
        institutionWebsite: education.institutionWebsite || "",
    };
};

function EducationForm({ onSave, editingEducation, onCancel }) {

    const [form, setForm] = useState(
    () => getInitialForm(editingEducation)
);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setForm(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
            ...(name === "currentlyStudying" && checked
                ? { endDate: "" }
                : {}),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        onSave({
            ...form,
            relevantCoursework: form.relevantCoursework
                .split(",")
                .map(item => item.trim())
                .filter(Boolean),

            achievements: form.achievements
                .split(",")
                .map(item => item.trim())
                .filter(Boolean),
        });
    };

    return (
        <form className="education-form" onSubmit={handleSubmit}>

            {/* BASIC INFORMATION */}
            <section className="education-form-section">
                <div className="education-form-section-heading">
                    <span>01 / THE BASICS</span>
                    <h3>Where did your journey begin?</h3>
                    <p>Add your institution and academic qualification.</p>
                </div>

                <div className="education-field">
                    <label>Institution / University <span>*</span></label>
                    <input
                        name="institution"
                        value={form.institution}
                        onChange={handleChange}
                        placeholder="e.g. University of Delhi"
                        required
                    />
                </div>

                <div className="education-form-grid">
                    <div className="education-field">
                        <label>Degree / Qualification <span>*</span></label>
                        <input
                            name="degree"
                            value={form.degree}
                            onChange={handleChange}
                            placeholder="e.g. Bachelor of Science"
                            required
                        />
                    </div>

                    <div className="education-field">
                        <label>Field of Study</label>
                        <input
                            name="fieldOfStudy"
                            value={form.fieldOfStudy}
                            onChange={handleChange}
                            placeholder="e.g. Mathematics"
                        />
                    </div>
                </div>

                <div className="education-field">
                    <label>Location</label>
                    <input
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="City, Country"
                    />
                </div>
            </section>

            {/* DATES AND ACADEMIC STATUS */}
            <section className="education-form-section">
                <div className="education-form-section-heading">
                    <span>02 / TIMELINE</span>
                    <h3>Your academic timeline</h3>
                    <p>Give visitors a quick view of your study journey.</p>
                </div>

                <div className="education-form-grid">
                    <div className="education-field">
                        <label>Start Date</label>
                        <input
                            type="month"
                            name="startDate"
                            value={form.startDate}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="education-field">
                        <label>End Date</label>
                        <input
                            type="month"
                            name="endDate"
                            value={form.endDate}
                            onChange={handleChange}
                            disabled={form.currentlyStudying}
                        />
                    </div>
                </div>

                <label className="education-current">
                    <input
                        type="checkbox"
                        name="currentlyStudying"
                        checked={form.currentlyStudying}
                        onChange={handleChange}
                    />
                    <span>
                        <strong>I'm currently studying here</strong>
                        <small>We'll show your timeline as ongoing.</small>
                    </span>
                </label>
            </section>

            {/* ACADEMIC DETAILS */}
            <details className="education-form-section education-optional-section">
                <summary>
                    <div className="education-form-section-heading">
                        <span>03 / ACADEMIC DETAILS</span>
                        <h3>Show them what you've learned</h3>
                        <p>Grades and coursework are optional, but can add context.</p>
                    </div>
                    <span className="education-expand-label">Optional · Expand</span>
                </summary>

                <div className="education-form-grid">
                    <div className="education-field">
                        <label>Grade / Score</label>
                        <input
                            name="grade"
                            value={form.grade}
                            onChange={handleChange}
                            placeholder="e.g. 8.5"
                        />
                    </div>

                    <div className="education-field">
                        <label>Grade Scale</label>
                        <select
                            name="gradeScale"
                            value={form.gradeScale}
                            onChange={handleChange}
                        >
                            <option value="">Select scale</option>
                            <option value="CGPA">CGPA</option>
                            <option value="GPA">GPA</option>
                            <option value="Percentage">Percentage</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                <div className="education-field">
                    <label>Relevant Coursework</label>
                    <textarea
                        name="relevantCoursework"
                        value={form.relevantCoursework}
                        onChange={handleChange}
                        placeholder="e.g. Mathematics, Physics, Computer Science"
                    />
                    <small>Separate subjects with commas.</small>
                </div>

                <div className="education-field">
                    <label>Achievements</label>
                    <textarea
                        name="achievements"
                        value={form.achievements}
                        onChange={handleChange}
                        placeholder="e.g. Academic scholarship, Dean's list"
                    />
                    <small>Separate achievements with commas.</small>
                </div>
            </details>

            {/* EXTRA DETAILS */}
            <details className="education-form-section education-optional-section">
                <summary>
                    <div className="education-form-section-heading">
                        <span>04 / EXTRA DETAILS</span>
                        <h3>Add a little more context</h3>
                        <p>Share your story and link to your institution.</p>
                    </div>
                    <span className="education-expand-label">Optional · Expand</span>
                </summary>

                <div className="education-field">
                    <label>Institution Website</label>
                    <input
                        type="url"
                        name="institutionWebsite"
                        value={form.institutionWebsite}
                        onChange={handleChange}
                        placeholder="https://university.edu"
                    />
                </div>

                <div className="education-field">
                    <label>Description</label>
                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Tell us about your studies, interests or academic journey..."
                    />
                </div>
            </details>

            {/* ACTIONS */}
            <div className="education-form-actions">
                <button type="submit">
                    {editingEducation ? "Save Changes" : "Add Education"}
                </button>

                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            </div>

        </form>
    );
}

export default EducationForm;
