import { useState } from "react";
import ExperienceForm from "./ExperienceForm";
import ExperienceList from "./ExperienceList";
import "./Experience.css";

function Experience({ experience = [], onSave, onDelete }) {
    const [editingExperience, setEditingExperience] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const handleSave = (formData) => {
        onSave(formData, editingExperience?._id || null);
        setEditingExperience(null);
        setShowForm(false);
    };

    const handleEdit = (item) => {
        setEditingExperience(item);
        setShowForm(true);
    };

    const handleCancel = () => {
        setEditingExperience(null);
        setShowForm(false);
    };

    const handleAdd = () => {
        setEditingExperience(null);
        setShowForm(true);
    };

    return (
        <div className="experience-section">
            <div className="experience-heading">
                <div>
                    <h2>Experience</h2>
                    <p>
                        Highlight your work history, internships and professional achievements.
                    </p>
                </div>

                {!showForm && (
                    <button onClick={handleAdd}>
                        + Add Experience
                    </button>
                )}
            </div>

            {showForm && (
                <ExperienceForm
                    key={editingExperience?._id || "new"}
                    onSave={handleSave}
                    editingExperience={editingExperience}
                    onCancel={handleCancel}
                />
            )}

            <ExperienceList
                experience={experience}
                onEdit={handleEdit}
                onDelete={onDelete}
            />
        </div>
    );
}

export default Experience;