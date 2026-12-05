
const API_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api`;

// CUSTOM API ERROR
export class ApiError extends Error {
    constructor(message, status = 0, data = null) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}

// CENTRAL API REQUEST HANDLER
const apiRequest = async (endpoint, options = {}) => {
    const token = localStorage.getItem("token");

    const headers = {
        ...options.headers,
    };

    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    let response;

    try {
        response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers,
        });
    } catch (error) {
        if (error.name === "AbortError") {
            throw error;
        }

        throw new ApiError(
            "Unable to connect to the server. Please check your connection and try again."
        );
    }

    // Read response safely
    const responseText = await response.text();

    let data = {};

    if (responseText) {
        try {
            data = JSON.parse(responseText);
        } catch {
            data = { message: responseText };
        }
    }

    // Handle unsuccessful responses
    if (!response.ok) {
        const message =
            data.message ||
            (response.status === 401
                ? "Your session has expired. Please log in again."
                : response.status === 403
                    ? "You don't have permission to perform this action."
                    : response.status === 404
                        ? "The requested information could not be found."
                        : response.status >= 500
                            ? "Something went wrong on our server. Please try again later."
                            : "Something went wrong. Please try again.");

        throw new ApiError(message, response.status, data);
    }

    return data;
};

// AUTHENTICATION
export const signupUser = async (userData) => {
    return apiRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify(userData),
    });
};

export const loginUser = async (userData) => {
    return apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(userData),
    });
};

export const getCurrentUser = async () => {
    return apiRequest("/auth/me");
};

export const forgotPassword = async (email) => {
    return apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
    });
};

// PORTFOLIOS
export const createPortfolio = async (portfolioData) => {
    return apiRequest("/portfolios", {
        method: "POST",
        body: JSON.stringify(portfolioData),
    });
};

export const getPortfolio = async (portfolioId) => {
    return apiRequest(`/portfolios/${portfolioId}`);
};

export const getPublicPortfolioUsername = async (username, portfolioId) => {
    return apiRequest(
        `/portfolios/public/${encodeURIComponent(username)}/${portfolioId}`
    );
};

export const getPublicPortfolios = async () => {
    return apiRequest("/portfolios");
};

export const updatePortfolio = async (portfolioId, portfolioData) => {
    return apiRequest(`/portfolios/${portfolioId}`, {
        method: "PUT",
        body: JSON.stringify(portfolioData),
    });
};

export const getMyPortfolio = async () => {
    return apiRequest("/portfolios/my");
};

export const deletePortfolio = async (portfolioId) => {
    return apiRequest(`/portfolios/${portfolioId}`, {
        method: "DELETE",
    });
};

export const togglePortfolioPublish = async (portfolioId, isPublic) => {
    return apiRequest(`/portfolios/${portfolioId}`, {
        method: "PUT",
        body: JSON.stringify({ isPublic }),
    });
};

// USER PROFILE
export const getProfile = async (username) => {
    return apiRequest(`/users/public/${encodeURIComponent(username)}`);
};

export const updateProfile = async (profileData) => {
    return apiRequest("/users/profile", {
        method: "PUT",
        body: JSON.stringify(profileData),
    });
};

// CLOUDINARY
const CLOUDINARY_CLOUD_NAME = "dqhgvqjfq";
const CLOUDINARY_UPLOAD_PRESET = "folioza_avatars";

const uploadCloudinaryImage = async (imageFile, folder) => {
    const formData = new FormData();

    formData.append("file", imageFile);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    formData.append("folder", folder);

    let response;

    try {
        response = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
            {
                method: "POST",
                body: formData,
            }
        );
    } catch {
        throw new Error(
            "Image upload failed. Please check your internet connection."
        );
    }

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error("Unable to process the image upload response.");
    }

    if (!response.ok) {
        throw new Error(
            data.error?.message || "Image upload failed. Please try again."
        );
    }

    return data.secure_url;
};

export const uploadProfileImage = async (imageFile) => {
    return uploadCloudinaryImage(imageFile, "folioza/avatars");
};

export const uploadProjectImage = async (imageFile) => {
    return uploadCloudinaryImage(imageFile, "folioza/projects");
};

export const uploadCertificateImage = async (imageFile) => {
    return uploadCloudinaryImage(imageFile, "folioza/certificates");
};

// AI BIO GENERATOR
export const generateBio = async (bioData) => {
    return apiRequest("/ai/generate-bio", {
        method: "POST",
        body: JSON.stringify(bioData),
    });
};

// AI PROJECT DESCRIPTION GENERATOR
export const generateProjectDescription = async (projectData) => {
    return apiRequest("/ai/generate-project-description", {
        method: "POST",
        body: JSON.stringify(projectData),
    });
};

// PORTFOLIO LINK CHECK
export const checkPortfolioLinks = async (portfolioId) => {
    return apiRequest(`/portfolios/${portfolioId}/link-check`, {
        method: "POST",
    });
};

// CONTACT
export const sendContactMessage = async (portfolioId, contactData) => {
    return apiRequest(`/contact/${portfolioId}`, {
        method: "POST",
        body: JSON.stringify(contactData),
    });
};

// RESUME UPLOAD
export const uploadResume = async (portfolioId, resumeFile) => {
    const formData = new FormData();

    formData.append("resume", resumeFile);

    return apiRequest(`/resumes/${portfolioId}`, {
        method: "POST",
        body: formData,
    });
};
