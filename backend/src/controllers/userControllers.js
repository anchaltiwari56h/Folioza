
const User = require("../models/User");
const Portfolio = require("../models/Portfolio");

// UPDATE USER PROFILE
const updateProfile = async (req, res) => {
    try {
        const {
            name,
            username,
            bio,
            location,
            website,
            github,
            linkedin,
            contactEmail,
             phone,
            avatar
        } = req.body;

        // Validate input types
        const stringFields = {
            name,
            username,
            bio,
            location,
            website,
            github,
            linkedin,
            avatar,
            contactEmail,
            phone,
        };

        for (const [field, value] of Object.entries(stringFields)) {
            if (value !== undefined && typeof value !== "string") {
                return res.status(400).json({
                    message: `${field} must be a string`
                });
            }
        }

        // Validate name
        if (name !== undefined && (!name.trim() || name.trim().length > 60)) {
            return res.status(400).json({
                message: "Name must be between 1 and 60 characters"
            });
        }

        // Validate bio
        if (bio !== undefined && bio.length > 500) {
            return res.status(400).json({
                message: "Bio cannot exceed 500 characters"
            });
        }

        // Validate location
        if (location !== undefined && location.length > 100) {
            return res.status(400).json({
                message: "Location cannot exceed 100 characters"
            });
        }

        // Validate URLs
        const urlFields = [website, github, linkedin];

        for (const url of urlFields) {
            if (url !== undefined && url.trim() !== "") {

                if (url.length > 500) {
                    return res.status(400).json({
                        message: "URL cannot exceed 500 characters"
                    });
                }

                try {
                    const parsedUrl = new URL(url);

                    if (!["http:", "https:"].includes(parsedUrl.protocol)) {
                        throw new Error();
                    }
                } catch {
                    return res.status(400).json({
                        message: "Please enter a valid HTTP or HTTPS URL"
                    });
                }
            }
        }

        // Validate avatar URL length
        if (avatar !== undefined && avatar.length > 2000) {
            return res.status(400).json({
                message: "Avatar URL is too long"
            });
        }

        // Validate username
        if (username !== undefined) {
            const cleanUsername = username.trim().toLowerCase();
            const userRegex = /^[a-z0-9-]{3,30}$/;

            if (!userRegex.test(cleanUsername)) {
                return res.status(400).json({
                    message: "Username must contain only lowercase letters, numbers and hyphens (3-30 characters)"
                });
            }

            const existingUser = await User.findOne({
                username: cleanUsername,
                _id: { $ne: req.user._id }
            });

            if (existingUser) {
                return res.status(400).json({
                    message: "Username already exists!"
                });
            }

            req.user.username = cleanUsername;
        }

        // Update name
        if (name !== undefined) {
            req.user.name = name.trim();
        }

        // Update profile information
        if (bio !== undefined) {
            req.user.profile.bio = bio;
        }
     // Validate public contact email
if (contactEmail !== undefined) {
    if (contactEmail.length > 254) {
        return res.status(400).json({
            message: "Contact email is too long"
        });
    }

    if (
        contactEmail.trim() !== "" &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())
    ) {
        return res.status(400).json({
            message: "Please enter a valid contact email"
        });
    }
}

// Validate phone
if (phone !== undefined && phone.length > 25) {
    return res.status(400).json({
        message: "Phone number cannot exceed 25 characters"
    });
}

        if (location !== undefined) {
            req.user.profile.location = location;
        }

        if (website !== undefined) {
            req.user.profile.website = website.trim();
        }

        if (github !== undefined) {
            req.user.profile.github = github.trim();
        }

        if (linkedin !== undefined) {
            req.user.profile.linkedin = linkedin.trim();
        }
 
         if (contactEmail !== undefined) {
    req.user.profile.contactEmail = contactEmail.trim().toLowerCase();
}

if (phone !== undefined) {
    req.user.profile.phone = phone.trim();
}

        if (avatar !== undefined) {
            req.user.profile.avatar = avatar;
        }

        const updatedUser = await req.user.save();

        res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: updatedUser._id,
                name: updatedUser.name,
                username: updatedUser.username,
                email: updatedUser.email,
                profile: updatedUser.profile
            }
        });

    } catch (error) {
        console.error("Update profile error:", error);

        res.status(500).json({
            message: "Server error while updating profile"
        });
    }
};


// GET PUBLIC PORTFOLIO BY USERNAME
const getPortfolio = async (req, res) => {
    try {
        const username = req.params.username;

        if (typeof username !== "string") {
            return res.status(400).json({
                message: "Invalid username"
            });
        }

        const user = await User.findOne({
            username: username.toLowerCase()
        }).select("name username profile");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const portfolio = await Portfolio.findOne({
            user: user._id,
            isPublic: true
        }).populate("user", "name username profile");

        if (!portfolio) {
            return res.status(404).json({
                message: "Public portfolio not found"
            });
        }

        res.status(200).json({
            portfolio
        });

    } catch (error) {
        console.error("Get portfolio error:", error);

        res.status(500).json({
            message: "Server error while fetching public portfolio"
        });
    }
};


module.exports = {
    updateProfile,
    getPortfolio
};
