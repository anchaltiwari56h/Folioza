
const generateBio = async (req, res) => {
    try {
        const { headline, category, skills } = req.body;

        // Validate required information
        if (!headline || !headline.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a professional headline.",
            });
        }

        if (!Array.isArray(skills)) {
            return res.status(400).json({
                success: false,
                message: "Skills must be provided as an array.",
            });
        }

        // Temporary generator until we connect an eligible AI provider
        const skillsText = skills.length
            ? skills.join(", ")
            : "a range of relevant skills";

        const bio = `I am a ${category || "professional"} with a focus on ${headline}. My skills include ${skillsText}. I enjoy learning, solving problems, and building meaningful projects while continuously improving my abilities.`;

        return res.status(200).json({
            success: true,
            bio,
        });

    } catch (error) {
        console.error("Bio generation error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to generate bio. Please try again.",
        });
    }
};
const generateProjectDescription = async (req, res) => {
    try {
        const { title, technologies, tagline } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a project title.",
            });
        }

        if (!Array.isArray(technologies)) {
            return res.status(400).json({
                success: false,
                message: "Technologies must be provided as an array.",
            });
        }

        const techText = technologies.length
            ? technologies.join(", ")
            : "relevant technologies";

        const description = `${title} is a project${tagline ? ` designed to ${tagline}` : ""}. It is built using ${techText}. This project demonstrates practical development skills, problem-solving, and the ability to create useful digital solutions.`;

        return res.status(200).json({
            success: true,
            description,
        });

    } catch (error) {
        console.error("Project description generation error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to generate project description.",
        });
    }
};

module.exports = { generateBio , generateProjectDescription,};
