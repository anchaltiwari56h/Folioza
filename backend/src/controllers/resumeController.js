
const cloudinary = require("../config/Cloudinary");
const Portfolio = require("../models/Portfolio");

// Upload or replace portfolio resume
const uploadResume = async (req, res) => {
    try {
        const { portfolioId } = req.params;

        if (!req.file) {
            return res.status(400).json({
                message: "Please select a PDF resume"
            });
        }

        const portfolio = await Portfolio.findById(portfolioId);

        if (!portfolio) {
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        if (portfolio.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You cannot update this portfolio"
            });
        }

        // Upload PDF to Cloudinary
        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "folioza/resumes",
                    resource_type: "raw",
                    public_id: `resume_${portfolioId}_${Date.now()}`,
                    format: "pdf",
                },
                (error, result) => {
                    if (error) return reject(error);
                    resolve(result);
                }
            );

            stream.end(req.file.buffer);
        });

        // Delete previous resume after successful upload
        if (portfolio.resume?.publicId) {
            try {
                await cloudinary.uploader.destroy(
                    portfolio.resume.publicId,
                    { resource_type: "raw" }
                );
            } catch (deleteError) {
                console.error("Old resume deletion error:", deleteError);
            }
        }

        portfolio.resume = {
            url: result.secure_url,
            publicId: result.public_id,
            fileName: req.file.originalname,
        };

        await portfolio.save();

        res.status(200).json({
            message: "Resume uploaded successfully",
            resume: portfolio.resume
        });

    } catch (error) {
        console.error("Resume upload error:", error);

        res.status(500).json({
            message: "Server error while uploading resume"
        });
    }
};

module.exports = { uploadResume };
