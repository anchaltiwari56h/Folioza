
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../../services/api";
import "./signup.css";

function Signup() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (
            !formData.name ||
            !formData.username ||
            !formData.email ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            setError("Please fill in all fields");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        try {
            setLoading(true);

            const data = await signupUser({
                name: formData.name,
                email: formData.email,
                password: formData.password,
                username: formData.username,
            });

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            navigate("/dashboard");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="signup-page">
            <div className="signup-decoration signup-decoration-one"></div>
            <div className="signup-decoration signup-decoration-two"></div>

            <section className="signup-card">
                <div className="signup-brand">
                    FOLIO<span>ZA.</span>
                </div>

                <div className="signup-heading">
                    <span className="signup-eyebrow">YOUR JOURNEY BEGINS</span>
                    <h1>Create your <span>space.</span></h1>
                    <p>Set up your account and give your work a place to shine.</p>
                </div>

                <form onSubmit={handleSubmit} className="signup-form">
                    <div className="signup-input-group">
                        <label htmlFor="name">Full name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Your full name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="signup-input-group">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            placeholder="Choose a username"
                            value={formData.username}
                            onChange={handleChange}
                        />
                        <span className="signup-hint">
                            Your portfolio URL will use this username.
                        </span>
                    </div>

                    <div className="signup-input-group">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="signup-input-row">
                        <div className="signup-input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Create password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="signup-input-group">
                            <label htmlFor="confirmPassword">Confirm password</label>
                            <input
                                id="confirmPassword"
                                name="confirmPassword"
                                type="password"
                                placeholder="Repeat password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="signup-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="signup-submit"
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Create my account"}
                        {!loading && <span>↗</span>}
                    </button>
                </form>

                <div className="signup-divider">
                    <span></span>
                    <p>ALREADY PART OF FOLIOZA?</p>
                    <span></span>
                </div>

                <p className="signup-login">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

                <p className="signup-bottom-note">
                    YOUR SPACE. YOUR STORY. YOUR PORTFOLIO.
                </p>
            </section>
        </main>
    );
}

export default Signup;
