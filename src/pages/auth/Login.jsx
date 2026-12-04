
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/api";
import "./login.css";

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        // Clear previous messages when the user edits the form.
        setError("");
        setSuccess("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (loading) return;

        setError("");
        setSuccess("");

        const email = formData.email.trim();

        if (!email || !formData.password) {
            setError("Please enter your email and password.");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        try {
            setLoading(true);

            const data = await loginUser({
                email,
                password: formData.password,
            });

            if (!data?.token || !data?.user) {
                throw new Error(
                    "We couldn't complete your login. Please try again."
                );
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            setSuccess("Login successful! Taking you to your dashboard...");

            // Give the success message a moment to be visible.
            setTimeout(() => {
                navigate("/dashboard", { replace: true });
            }, 800);

        } catch (err) {
            setError(
                err.message || "Unable to log in. Please try again."
            );
            setLoading(false);
        }
    };

    return (
        <main className="login-page">
            <div className="login-decoration login-decoration-one"></div>
            <div className="login-decoration login-decoration-two"></div>

            <section className="login-card">
                <div className="login-brand">
                    FOLIO<span>ZA.</span>
                </div>

                <div className="login-heading">
                    <span className="login-eyebrow">WELCOME BACK</span>
                    <h1>
                        Good to see <span>you again.</span>
                    </h1>
                    <p>Log in to continue building your story.</p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="login-form"
                    noValidate
                >
                    <div className="login-input-group">
                        <label htmlFor="email">Email address</label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="email"
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? "login-error" : undefined}
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className="login-input-group">
                        <label htmlFor="password">Password</label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className="login-forgot">
                        <Link to="/forgot-password">
                            Forgot password?
                        </Link>
                    </div>

                    {error && (
                        <p
                            className="login-error"
                            id="login-error"
                            role="alert"
                            aria-live="polite"
                        >
                            {error}
                        </p>
                    )}

                    {success && (
                        <p
                            className="login-success"
                            role="status"
                            aria-live="polite"
                        >
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="login-spinner"></span>
                                Logging in...
                            </>
                        ) : (
                            <>
                                Login to your account
                                <span>↗</span>
                            </>
                        )}
                    </button>
                </form>

                <div className="login-divider">
                    <span></span>
                    <p>NEW TO FOLIOZA?</p>
                    <span></span>
                </div>

                <p className="login-signup">
                    Don't have an account?
                    <Link to="/signup"> Create account</Link>
                </p>

                <p className="login-bottom-note">
                    YOUR SPACE. YOUR STORY. YOUR PORTFOLIO.
                </p>
            </section>
        </main>
    );
}

export default Login;
