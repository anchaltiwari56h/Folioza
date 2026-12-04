
import { useEffect, useMemo, useState } from "react";
import {
    updateProfile,
    uploadProfileImage,
    getCurrentUser
} from "../../services/api";

import "./setting.css";

function Settings() {
    const [formData, setFormData] = useState({
        name: "",
        username: "",
        bio: "",
        location: "",
        website: "",
        github: "",
        linkedin: "",
        avatar: "",
        contactEmail: "",
        phone: "",
    });

    const [selectedImage, setSelectedImage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Generate image preview
    const previewImage = useMemo(() => {
        if (!selectedImage) return "";
        return URL.createObjectURL(selectedImage);
    }, [selectedImage]);

    // Clean up generated image URL
    useEffect(() => {
        return () => {
            if (previewImage) {
                URL.revokeObjectURL(previewImage);
            }
        };
    }, [previewImage]);

    // Load existing user information
    useEffect(() => {
        let isMounted = true;

        const loadUser = async () => {
            try {
                const result = await getCurrentUser();
                const storedUser = result.user;

                if (!isMounted) return;

                localStorage.setItem("user", JSON.stringify(storedUser));

                setFormData({
                    name: storedUser.name || "",
                    username: storedUser.username || "",
                    bio: storedUser.profile?.bio || "",
                    location: storedUser.profile?.location || "",
                    website: storedUser.profile?.website || "",
                    github: storedUser.profile?.github || "",
                    linkedin: storedUser.profile?.linkedin || "",
                    avatar: storedUser.profile?.avatar || "",
                    contactEmail: storedUser.profile?.contactEmail || "",
                    phone: storedUser.profile?.phone || "",
                });
            } catch {
                if (isMounted) {
                    setError("Unable to load profile information.");
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        loadUser();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle image selection
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        setError("");
        setSuccess("");

        if (!file) {
            setSelectedImage(null);
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Please select a JPG, PNG, or WEBP image.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must be less than 5 MB.");
            e.target.value = "";
            return;
        }

        setSelectedImage(file);
    };

    // Save profile and upload image if selected
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");
        setSuccess("");

        try {
            let avatarUrl = formData.avatar;

            if (selectedImage) {
                avatarUrl = await uploadProfileImage(selectedImage);
            }

            const updatedProfile = {
                ...formData,
                avatar: avatarUrl
            };

            const result = await updateProfile(updatedProfile);

            const storedUser = JSON.parse(
                localStorage.getItem("user") || "{}"
            );

            localStorage.setItem(
                "user",
                JSON.stringify({
                    ...storedUser,
                    ...result.user,
                    profile: result.user.profile
                })
            );

            setFormData(updatedProfile);
            setSelectedImage(null);

            setSuccess("Profile updated successfully!");
        } catch (err) {
            setError(err.message || "Unable to update profile.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="settings-loading">
                Loading profile...
            </div>
        );
    }

    const initials = formData.name
        .split(" ")
        .filter(Boolean)
        .map(word => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    return (
        <main className="settings-page">
            <header className="settings-header">
                <div>
                    <span className="settings-label">ACCOUNT</span>
                    <h1>Profile Settings</h1>
                    <p>Manage your personal information and public profile.</p>
                </div>
            </header>

            <form onSubmit={handleSubmit}>
                {/* PROFILE CARD */}
                <section className="settings-card profile-card">
                    <div className="settings-card-heading">
                        <div>
                            <h2>Profile Information</h2>
                            <p>Your identity across Folioza.</p>
                        </div>
                    </div>

                    {/* PROFILE IMAGE */}
                    <div className="settings-avatar-area">
                        <div className="settings-avatar">
                            {previewImage || formData.avatar ? (
                                <img
                                    src={previewImage || formData.avatar}
                                    alt="Profile"
                                />
                            ) : (
                                initials || "U"
                            )}
                        </div>

                        <div className="settings-avatar-details">
                            <h3>{formData.name || "Your Name"}</h3>
                            <p>@{formData.username || "username"}</p>

                            <label
                                htmlFor="avatar-upload"
                                className="avatar-upload-button"
                            >
                                Choose Photo
                            </label>

                            <input
                                id="avatar-upload"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleImageChange}
                                hidden
                            />

                            <small>
                                JPG, PNG or WEBP. Maximum size: 5 MB.
                            </small>
                        </div>
                    </div>

                    <div className="settings-grid">
                        <div className="settings-field">
                            <label>Full Name</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                            />
                        </div>

                        <div className="settings-field">
                            <label>Username</label>
                            <input
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="your-username"
                                required
                            />
                            <small>
                                3–30 characters: lowercase letters,
                                numbers and hyphens.
                            </small>
                        </div>

                        <div className="settings-field full-width">
                            <label>Bio</label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder="Tell people a little about yourself..."
                                rows="4"
                            />
                        </div>

                        <div className="settings-field">
                            <label>Location</label>
                            <input
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Your city or country"
                            />
                        </div>

                        <div className="settings-field">
                            <label>Public Contact Email</label>
                            <input
                                name="contactEmail"
                                type="email"
                                value={formData.contactEmail}
                                onChange={handleChange}
                                placeholder="you@example.com"
                            />
                            <small>
                                Visitors can use this email to contact you about opportunities.
                            </small>
                        </div>

                        <div className="settings-field">
                            <label>Phone Number (Optional)</label>
                            <input
                                name="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91 98765 43210"
                            />
                        </div>
                    </div>
                </section>

                {/* SOCIAL LINKS */}
                <section className="settings-card">
                    <div className="settings-card-heading">
                        <div>
                            <h2>Social & Website Links</h2>
                            <p>Help visitors discover more of your work.</p>
                        </div>
                    </div>

                    <div className="settings-grid">
                        <div className="settings-field full-width">
                            <label>Personal Website</label>
                            <input
                                name="website"
                                type="url"
                                value={formData.website}
                                onChange={handleChange}
                                placeholder="https://yourwebsite.com"
                            />
                        </div>

                        <div className="settings-field">
                            <label>GitHub</label>
                            <input
                                name="github"
                                type="url"
                                value={formData.github}
                                onChange={handleChange}
                                placeholder="https://github.com/username"
                            />
                        </div>

                        <div className="settings-field">
                            <label>LinkedIn</label>
                            <input
                                name="linkedin"
                                type="url"
                                value={formData.linkedin}
                                onChange={handleChange}
                                placeholder="https://linkedin.com/in/username"
                            />
                        </div>
                    </div>
                </section>

                {/* PROFESSIONAL CONTACT */}
                <section className="settings-card">
                    <div className="settings-card-heading">
                        <div>
                            <h2>Professional Contact</h2>
                            <p>Let recruiters and visitors contact you about opportunities.</p>
                        </div>
                    </div>

                    <div className="settings-grid">
                        <div className="settings-field">
                            <label>✉️ Public Contact Email</label>
                            <input
                                type="email"
                                name="contactEmail"
                                value={formData.contactEmail}
                                onChange={handleChange}
                                placeholder="yourprofessional@email.com"
                            />
                            <small>
                                This email will receive messages from your portfolio.
                            </small>
                        </div>

                        <div className="settings-field">
                            <label>☎️ Phone Number</label>
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="+91 98765 43210"
                            />
                            <small>
                                Optional. Visitors can use this to contact you directly.
                            </small>
                        </div>
                    </div>
                </section>

                {error && (
                    <p className="settings-message settings-error">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="settings-message settings-success">
                        {success}
                    </p>
                )}

                <div className="settings-actions">
                    <button type="submit" disabled={saving}>
                        {saving ? "Uploading & Saving..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </main>
    );
}

export default Settings;
