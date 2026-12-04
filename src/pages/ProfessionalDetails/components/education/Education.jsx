
import { useState } from "react";
import EducationForm from "./EducationForm";
import EducationList from "./EducationList";
import "./Education.css";

function Education({ education = [], onSave, onDelete }) {
    const [editingEducation, setEditingEducation] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const handleSave = (formData) => {
        onSave(formData, editingEducation?._id || null);

        setEditingEducation(null);
        setShowForm(false);
    };

    const handleEdit = (item) => {
        setEditingEducation(item);
        setShowForm(true);
    };

    const handleCancel = () => {
        setEditingEducation(null);
        setShowForm(false);
    };

    const handleAdd = () => {
        setEditingEducation(null);
        setShowForm(true);
    };

    return (
        <div className="education-section">

            <div className="education-heading">
                <div>
                    <h2>Education</h2>
                    <p>Add your academic qualifications and learning journey.</p>
                </div>

                {!showForm && (
                    <button onClick={handleAdd}>
                        + Add Education
                    </button>
                )}
            </div>

            {showForm && (
                <EducationForm
                     key={editingEducation?._id || "new"}
                    onSave={handleSave}
                    editingEducation={editingEducation}
                    onCancel={handleCancel}
                />
            )}

            <EducationList
                education={education}
                onEdit={handleEdit}
                onDelete={onDelete}
            />

        </div>
    );
}

export default Education;
