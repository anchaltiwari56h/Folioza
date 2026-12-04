
import { useState } from "react";
import CertificationForm from "./CertificationForm";
import CertificationList from "./CertificationList";
import "./Certification.css";

function Certification({ certifications = [], onSave, onDelete }) {
    const [editingCertification, setEditingCertification] = useState(null);
    const [showForm, setShowForm] = useState(false);

    const handleSave = (formData) => {
        onSave(formData, editingCertification?._id || null);
        setEditingCertification(null);
        setShowForm(false);
    };

    const handleEdit = (item) => {
        setEditingCertification(item);
        setShowForm(true);
    };

    const handleCancel = () => {
        setEditingCertification(null);
        setShowForm(false);
    };

    const handleAdd = () => {
        setEditingCertification(null);
        setShowForm(true);
    };

    return (
        <div className="certification-section">
            <div className="certification-heading">
                <div>
                    <h2>Certifications</h2>
                    <p>Showcase your credentials, achievements and verified skills.</p>
                </div>

                {!showForm && (
                    <button onClick={handleAdd}>
                        + Add Certification
                    </button>
                )}
            </div>

            {showForm && (
                 <CertificationForm
                    key={editingCertification?._id || "new"}
                    onSave={handleSave}
                    editingCertification={editingCertification}
                    onCancel={handleCancel}
                /> 
            )}

            <CertificationList
                certifications={certifications}
                onEdit={handleEdit}
                onDelete={onDelete}
            />
        </div>
    );
}

export default Certification;
