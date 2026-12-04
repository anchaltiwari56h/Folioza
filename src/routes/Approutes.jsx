
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

// Lazy-loaded pages
const Home = lazy(() => import("../pages/public/Home"));
const Login = lazy(() => import("../pages/auth/Login"));
const Signup = lazy(() => import("../pages/auth/Signup"));
const Dashboard = lazy(() => import("../pages/dashboard/Dashboard"));
const ForgotPassword = lazy(() => import("../pages/auth/ForgotPassword"));
const Create = lazy(() => import("../pages/dashboard/Create"));
const Preview = lazy(() => import("../pages/dashboard/Preview"));
const PublicPortfolio = lazy(() => import("../pages/public/Portfolio"));
const DashboardLayout = lazy(() => import("../layouts/DashboardLayout"));
const Explore = lazy(() => import("../pages/explore/Explore"));
const Builder = lazy(() => import("../components/builder/Builder"));
const Settings = lazy(() => import("../pages/dashboard/Settings"));
const VibeCheck = lazy(() => import("../pages/dashboard/VibeCheck"));
const PublicProjects = lazy(() => import("../pages/public/Projects"));
const ProfessionalDetails = lazy(() => import("../pages/ProfessionalDetails/Detail"));

// Keep route protection components loaded normally
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

function AppRoutes() {
    return (
        <Suspense
            fallback={
                <div className="page-loading">
                    <p>Loading...</p>
                </div>
            }
        >
            <Routes>
                {/* Public pages */}
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />

                <Route
                    path="/:username/:portfolioId/projects"
                    element={<PublicProjects />}
                />

                <Route
                    path="/:username/:portfolioId"
                    element={<PublicPortfolio />}
                />

                {/* Authentication pages */}
                <Route element={<PublicRoute />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                </Route>

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                {/* Protected pages */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<DashboardLayout />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                    </Route>

                    <Route path="/vibe-check" element={<VibeCheck />} />
                    <Route path="/create" element={<Create />} />
                    <Route path="/settings" element={<Settings />} />
                    <Route
                        path="/professional-details"
                        element={<ProfessionalDetails />}
                    />
                    <Route path="/builder" element={<Builder />} />
                    <Route path="/preview" element={<Preview />} />
                </Route>

                {/* 404 */}
                <Route
                    path="*"
                    element={
                        <div>
                            <h1>404</h1>
                            <p>Page not found</p>
                        </div>
                    }
                />
            </Routes>
        </Suspense>
    );
}

export default AppRoutes;
