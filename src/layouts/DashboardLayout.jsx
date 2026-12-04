
import { useEffect, useState } from "react";
import {
    Outlet,
    NavLink,
    useNavigate,
} from "react-router-dom";

import "./dashboard.css";

function DashboardLayout() {
    const navigate = useNavigate();

    const [drawerOpen, setDrawerOpen] = useState(false);

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setDrawerOpen(false);
        navigate("/login");
    };

    const closeDrawer = () => {
        setDrawerOpen(false);
    };


    // Close drawer with Escape key
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeDrawer();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const navigationLinks = [
        { to: "/dashboard", label: "Dashboard", end: true },
        { to: "/create", label: "Create" },
        { to: "/settings", label: "Settings" },
        { to: "/professional-details", label: "Professional Details" },
        { to: "/vibe-check", label: "Vibe Check" }
    ];

    return (
        <div className="dashboard-layout">

            <header className="workspace-navbar">

                <div
                    className="workspace-brand"
                    onClick={() => navigate("/dashboard")}
                >
                    Folioza
                </div>

                {/* Desktop Navigation */}
                <nav className="workspace-nav-links">
                    {navigationLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                {/* User Area */}
                <div className="workspace-user">

                    <span className="workspace-user-name">
                        {user?.name || "Creator"}
                    </span>

                    <button
                        className="workspace-logout"
                        onClick={handleLogout}
                    >
                        Log out
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        className={`workspace-menu-button ${
                            drawerOpen ? "open" : ""
                        }`}
                        onClick={() => setDrawerOpen(!drawerOpen)}
                        aria-label={drawerOpen ? "Close menu" : "Open menu"}
                        aria-expanded={drawerOpen}
                        aria-controls="workspace-drawer"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                </div>

            </header>

            {/* Mobile Drawer Backdrop */}
            <div
                className={`workspace-overlay ${
                    drawerOpen ? "visible" : ""
                }`}
                onClick={closeDrawer}
                aria-hidden="true"
            />

            {/* Mobile Side Drawer */}
            <aside
                id="workspace-drawer"
                className={`workspace-drawer ${
                    drawerOpen ? "drawer-open" : ""
                }`}
                aria-hidden={!drawerOpen}
            >

                <div className="drawer-header">
                    <div>
                        <span className="drawer-eyebrow">
                            YOUR WORKSPACE
                        </span>

                        <h3>Folioza Menu</h3>
                    </div>

                    <button
                        className="drawer-close"
                        onClick={closeDrawer}
                        aria-label="Close menu"
                    >
                        &times;
                    </button>
                </div>

                <div className="drawer-user">
                    <div className="drawer-avatar">
                        {(user?.name || "C").charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <strong>{user?.name || "Creator"}</strong>
                        <span>Portfolio Creator</span>
                    </div>
                </div>

                <nav className="drawer-navigation">
                    {navigationLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end={link.end}
                            onClick={closeDrawer}
                        >
                            <span>{link.label}</span>
                            <span className="drawer-arrow">›</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="drawer-footer">
                    <button
                        className="drawer-logout"
                        onClick={handleLogout}
                    >
                        <span>↗</span>
                        Log out
                    </button>

                    <p>Your work. Your world. Your moment.</p>
                </div>

            </aside>

            <main className="dash-content">
                <Outlet />
            </main>

        </div>
    );
}

export default DashboardLayout;
