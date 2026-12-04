
const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema(
    {
        user:{
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        title:{
            type: String,
            required: true,
            trim:true,

        },

        headline:{
            type:String,
            default: "",
        },
        category: {
            type: String,
            enum: [
                "Developer",
                "Designer",
                "Student",
                "Creator",
                "Photographer",
                "Freelancer",
                "Other",
            ],
            default: "Other",
            trim: true,
        },
        about:{
            type:String,
            default:"",
        },
       
       
        skills: {
            type: [String],
            default: [],
        },
       
projects: [
    {
        title: {
            type: String,
            default: "",
            trim: true,
        },
        tagline: {
            type: String,
            default: "",
        },
        description: {
            type: String,
            default: "",
        },
        category: {
            type: String,
            default: "Web Application",
        },
        status: {
            type: String,
            default: "Completed",
        },
        technologies: {
            type: [String],
            default: [],
        },
        image: {
            type: String,
            default: "",
        },
        images: {
            type: [String],
            default: [],
        },
        featured: {
            type: Boolean,
            default: false,
        },
       features: {
    type: [
        {
            title: {
                type: String,
                default: "",
            },
            description: {
                type: String,
                default: "",
            },
        },
    ],
    default: [],
},
        problem: {
            type: String,
            default: "",
        },
        solution: {
            type: String,
            default: "",
        },
        challenges: {
            type: String,
            default: "",
        },
        learning: {
            type: String,
            default: "",
        },
        duration: {
            type: String,
            default: "",
        },
        teamType: {
            type: String,
            default: "Individual",
        },
        github: {
            type: String,
            default: "",
        },
        liveDemo: {
            type: String,
            default: "",
        },
        videoDemo: {
            type: String,
            default: "",
        },
        documentation: {
            type: String,
            default: "",
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
],

education: {
    type: [
        {
            institution: { type: String, default: "", trim: true },
            degree: { type: String, default: "", trim: true },
            fieldOfStudy: { type: String, default: "", trim: true },
            location: { type: String, default: "", trim: true },

            startDate: { type: String, default: "" },
            endDate: { type: String, default: "" },
            currentlyStudying: { type: Boolean, default: false },

            grade: { type: String, default: "", trim: true },
            gradeScale: {
                type: String,
                enum: ["CGPA", "GPA", "Percentage", "Other", ""],
                default: "",
            },

            relevantCoursework: {
                type: [String],
                default: [],
            },

            achievements: {
                type: [String],
                default: [],
            },

            description: { type: String, default: "" },
            institutionWebsite: { type: String, default: "", trim: true },
        },
    ],
    default: [],
},

experience: {
    type: [
        {
            company: { type: String, default: "", trim: true },
            position: { type: String, default: "", trim: true },

            employmentType: {
                type: String,
                enum: [
                    "Full-time",
                    "Part-time",
                    "Internship",
                    "Freelance",
                    "Contract",
                    "Self-employed",
                    "Other",
                ],
                default: "Full-time",
            },

            workMode: {
                type: String,
                enum: ["On-site", "Remote", "Hybrid", ""],
                default: "",
            },

            location: { type: String, default: "", trim: true },

            startDate: { type: String, default: "" },
            endDate: { type: String, default: "" },
            currentlyWorking: { type: Boolean, default: false },

            technologies: {
                type: [String],
                default: [],
            },

            achievements: {
                type: [String],
                default: [],
            },

            description: { type: String, default: "" },
            companyWebsite: { type: String, default: "", trim: true },
        },
    ],
    default: [],
},
certifications: {
    type: [
        {
            name: {
                type: String,
                default: "",
                trim: true,
            },
            issuingOrganization: {
                type: String,
                default: "",
                trim: true,
            },
            issueDate: {
                type: String,
                default: "",
            },
            expirationDate: {
                type: String,
                default: "",
            },
            hasNoExpiration: {
                type: Boolean,
                default: false,
            },
            credentialId: {
                type: String,
                default: "",
                trim: true,
            },
            credentialUrl: {
                type: String,
                default: "",
                trim: true,
            },
            skills: {
                type: [String],
                default: [],
            },
            description: {
                type: String,
                default: "",
            },
            certificateImage: {
            type: String,
            default: "",
        },
        },
    ],
    default: [],
},

 resume: {
    url: {
        type: String,
        default: "",
    },
    publicId: {
        type: String,
        default: "",
    },
    fileName: {
        type: String,
        default: "",
    },
},

        theme:{
            type:String,
            default:"default",
        },
        isPublic:{
            type:Boolean,
            default:true,
        },
    },{
        timestamps:true,
    }
);

module.exports = mongoose.model("Portfolio", portfolioSchema)