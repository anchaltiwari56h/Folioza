const { checkUrl } = require("../utils/linkChecker");

const Portfolio = require("../models/Portfolio");
const User = require("../models/User");

// creating portfolio
const createPortfolio = async(req, res)=>{

    try{
        const{title, headline, category, about, skills, projects, education,
    experience,  certifications, theme, isPublic} = req.body;

        if(!title){
            return res.status(400).json({
                message: "Insert a title first"
            })
        }

        const portfolio = await Portfolio.create({
            user:req.user._id,
            title,
            headline,
            category,
            skills,
            projects,
            education,
            experience,
            theme,
            isPublic,
            certifications,
            about
        })

        res.status(201).json({
            message: "Your Portfolio created Successfully",
            portfolio
        });

    } catch(error){
       console.error("Created Portfolio error", error),
       res.status(500).json({
        message:"Server error while creating protfolio"
       })
    }
};

  // getting all portfolis

 const getPortfolios = async(req, res)=>{
    try{
        const portfolios = await Portfolio.find({
            isPublic : true,
        })
        .populate("user", "name username profile")
        .sort({createdAt : -1});

        res.status(200).json({
           count: portfolios.length,
           portfolios,
        })
    } catch(error){
        console.error("Get portfolio error: " , error)

        res.status(500).json({
            message:"Server error while fetching portfolios"
        })
    }
 };

   // getting one portfolio


const getPortfolio = async(req, res)=>{
    try {
        const portfolio = await Portfolio.findById(req.params.id)
            .populate("user", "name username");

        if(!portfolio){
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        if(portfolio.user._id.toString() !== req.user._id.toString()){
            return res.status(403).json({
                message: "You are not allowed to access this portfolio"
            });
        }

        res.status(200).json({
            portfolio
        });

    } catch(error) {
        console.error("Get portfolio error:", error);

        res.status(500).json({
            message: "Server error while fetching portfolio"
        });
    }
};
 

 // get my portfolio
  const getMyPortfolio = async(req, res) => {
        try{
            const portfolios = await Portfolio.find({
                user: req.user._id,
            })
            .populate("user", "name username")
            .sort({ createdAt: -1});

         res.status(200).json({
            count: portfolios.length,
            portfolios,
         })
    } catch(error){
        console.error("Getting portfolio error", error);

        res.status(500).json({
            message: "Server error while fetching your Portfolio."
        })
    }
  }

 // update portfolio

 const updatePortfolio = async(req, res)=>{
    try{
        const portfolio = await Portfolio.findById(req.params.id);

        if(!portfolio){
            return res.status(404).json({
                message: "Portfolio not found"
            })
        }

        if(portfolio.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                message: "You are not allowed to update this Portfolio"
            })
        }

   const {
    title,
    headline,
    category,
    about,
    skills,
    projects,
    education,
    experience,
    certifications,
    theme,
    isPublic
} = req.body;

const updateData = {
    title,
    headline,
    category,
    about,
    skills,
    projects,
    education,
    experience,
    certifications,
    theme,
    isPublic
};

Object.keys(updateData).forEach(key => {
    if(updateData[key] === undefined){
        delete updateData[key];
    }
});

const updatedPortfolio = await Portfolio.findByIdAndUpdate(
    req.params.id,
    updateData,
    {
        new: true,
        runValidators: true
    }
);

    res.status(200).json({
        message:"Portfolio updated successfully",
        portfolio: updatedPortfolio
    });

        
    } catch(error){
      console.error("Update portfolio error: ", error);
      res.status(500).json({
        message: "Server error while updating portfolio"
      });

    }
 };

 // deleting portfolio

const deletePortfolio = async(req,res)=>{
    try{
        const portfolio = await Portfolio.findById(req.params.id);

        if(!portfolio){
            return res.status(404).json({
                message: "Portfolio not found"
            })
        }

        if(portfolio.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                message: "You can't delete this Portfolio"
            })
        }

        await Portfolio.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message:"Portfolio deleted successfully"
        });
    } catch(error) {
    console.error("Delete portfolio error :", error);

    res.status(500).json({
        message:"Server error while deleting Portfolio "
    })
    }
};

 const getPortfolioUsername = async(req,res)=>{
    try{
        const username = req.params.username.replace(/^@/, "").toLowerCase();
         const { portfolioId } = req.params;

        const user = await User.findOne({username})
         .select("name username profile");

         if(!user){
            return res.status(404).json({
                message: "User not found"
            })
         }

        const portfolio = await Portfolio.findOne({
            user: user._id,
            isPublic: true,
            _id: portfolioId,
        })


        if(!portfolio){
            return res.status(404).json({
                message: "Public portfolio not found",
            })
        }
        console.log(
    "PUBLIC PROJECT DATA:",
    JSON.stringify(portfolio.projects, null, 2)
);

        res.status(200).json({
            user, portfolio,
        });
    } catch(error){
        console.error("Get public portfolio error:", error);

        res.status(500).json({
            message:"Server error while fetching portfolio"
        })
    }
 }


// Check portfolio project links
const checkPortfolioLinks = async (req, res) => {
    try {
        const portfolio = await Portfolio.findById(req.params.id);

        if (!portfolio) {
            return res.status(404).json({
                message: "Portfolio not found"
            });
        }

        // Make sure this portfolio belongs to the logged-in user
        if (portfolio.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You are not allowed to check these links"
            });
        }

        const validateUrl = (value) => {
            if (!value || typeof value !== "string") {
                return false;
            }

            try {
                const url = new URL(value.trim());

                return (
                    ["http:", "https:"].includes(url.protocol) &&
                    !url.username &&
                    !url.password
                );
            } catch {
                return false;
            }
        };

       const checkedProjects = await Promise.all(
    portfolio.projects.map(async (project) => {
       const [github, liveDemo] = await Promise.all([
    validateUrl(project.github)
        ? checkUrl(project.github)
        : Promise.resolve({ status: "invalid", message: "Invalid URL" }),

    validateUrl(project.liveDemo)
        ? checkUrl(project.liveDemo)
        : Promise.resolve({ status: "invalid", message: "Invalid URL" })
]);


        return {
            projectId: project._id,
            title: project.title,

            github: {
                url: project.github || "",
                ...github
            },

            liveDemo: {
                url: project.liveDemo || "",
                ...liveDemo
            }
        };
    })
);

        res.status(200).json({
            message: "Portfolio link audit completed",
            lastChecked: new Date(),
            projects: checkedProjects,
            note: "Links were checked using HTTP requests. Some websites may block automated checks."
        });

    } catch (error) {
        console.error("Portfolio link check error:", error);

        res.status(500).json({
            message: "Server error while checking portfolio links"
        });
    }
};


module.exports = {
    createPortfolio,
    getPortfolios,
    getPortfolio,
    updatePortfolio,
    deletePortfolio,
    getPortfolioUsername,
    getMyPortfolio,
    checkPortfolioLinks,
 }