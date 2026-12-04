import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BuilderPreview from "./builderPreview";
import ResumeManager from "../../components/builder/resumeManager";
import {
    createPortfolio,
    getPortfolio,
    updatePortfolio,
    uploadProjectImage,
    generateBio,
    generateProjectDescription,
    
} from "../../services/api";
import "./builder.css";


const skillCatalog = [
    {
        category: "Frontend Development",
        items: [
            { name: "React", icon: "react/react-original" },
            { name: "JavaScript", icon: "javascript/javascript-original" },
            { name: "HTML", icon: "html5/html5-original" },
            { name: "CSS", icon: "css3/css3-original" },
        ],
    },
    {
        category: "Backend Development",
        items: [
            { name: "Node.js", icon: "nodejs/nodejs-original" },
            { name: "Express", icon: "express/express-original" },
            { name: "Python", icon: "python/python-original" },
            { name: "Java", icon: "java/java-original" },
        ],
    },
    {
        category: "Database",
        items: [
            { name: "MongoDB", icon: "mongodb/mongodb-original" },
            { name: "MySQL", icon: "mysql/mysql-original" },
            { name: "Firebase", icon: "firebase/firebase-plain" },
        ],
    },
    {
        category: "Mobile Development",
        items: [
            { name: "Kotlin", icon: "kotlin/kotlin-original" },
            { name: "React Native", icon: "react/react-original" },
            { name: "Flutter", icon: "flutter/flutter-original" },
        ],
    },
    {
        category: "Tools & Platforms",
        items: [
            { name: "Git", icon: "git/git-original" },
            { name: "GitHub", icon: "github/github-original" },
            { name: "Docker", icon: "docker/docker-original" },
            { name: "Postman", icon: "postman/postman-original" },
        ],
    },
];

function Builder(){
    const location = useLocation();
    const navigate = useNavigate();

    const [skillSearch, setSkillSearch] = useState("");
    const portfolioId = location.state?.portfolioId;
    const isEditMode = Boolean(portfolioId);
 const [isPublic, setIsPublic] = useState(false);
   const [resumeData, setResumeData] = useState(null);

  const [featureInput, setFeatureInput] = useState({
    title: "",
    description: "",
});

    const selectedTemplate = location.state?.template || "default";

      const [formData, setFormData] = useState({
        title: "",
        headline: "",
        about: "",
        skills: [],
        projects: [],
        category: "Developer",
        theme: location.state?.template || null,
    });

    const [skillInput , setSkillInput]= useState("");
    const [error, setError] = useState("");
    const [loading , setLoading] = useState(false);

    useEffect(()=> {
        if(!portfolioId) return;

        const loadPortfolio = async() => {
            try{
                const data = await getPortfolio(portfolioId);
            
            const portfolio = data.portfolio;
            setIsPublic(portfolio.isPublic ?? false);

            setResumeData(portfolio.resume || null);

            setFormData({
                title: portfolio.title || "",
                headline: portfolio.headline || "",
                category: portfolio.category || "Developer",
                about: portfolio.about || "",
                skills: portfolio.skills || [],
                projects: portfolio.projects || [],
                theme: portfolio.theme || location.state?.template || null,
            });
        } catch(error){
            console.error("Edit portfolio error:", error);
            setError(error.message);
        }
    } ; 
     loadPortfolio();  
    }, [portfolioId, location.state?.template] );

   
    
    const [generatingBio, setGeneratingBio] = useState(false);
    const [editProject , setEditProject] = useState(null);
   const [generatingProjectDescription, setGeneratingProjectDescription] = useState(false);
   const [newProject, setNewProject] = useState({
    title: "",
    tagline: "",
    description: "",
    category: "Web Application",
    status: "Completed",
    technologies: "",
    image: "",
    images: [],
    featured: false,
    features: [],
    problem: "",
    solution: "",
    challenges: "",
    learning: "",
    duration: "",
    teamType: "Individual",
    github: "",
    liveDemo: "",
    videoDemo: "",
    documentation: "",
});

const [uploadingImage, setUploadingImage] = useState(false);
const [uploadingScreenshots, setUploadingScreenshots] = useState(false);
    
const [screenshotUrl, setScreenshotUrl] = useState("");

    const handleChange = (event)=>{
        const {name , value }= event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };
  
  const handleGenerateBio = async () => {
    if (!formData.headline.trim()) {
        setError("Please enter your headline first.");
        return;
    }

    try {
        setGeneratingBio(true);
        setError("");

        const data = await generateBio({
            headline: formData.headline,
            category: formData.category,
            skills: formData.skills,
        });

        console.log("BIO API RESPONSE:", data);

        setFormData((previous) => ({
            ...previous,
            about: data.bio,
        }));

    } catch (error) {
        console.error("BIO GENERATION ERROR:", error);
        setError(error.message);
    } finally {
        setGeneratingBio(false);
    }
};

  const handleGenerateProjectDescription = async () => {
    if (!newProject.title.trim()) {
        setError("Please enter a project title first.");
        return;
    }

    try {
        setGeneratingProjectDescription(true);
        setError("");

        const data = await generateProjectDescription({
            title: newProject.title,
            tagline: newProject.tagline,
            technologies: formData.skills 
            ,
        });

        setNewProject((previous) => ({
            ...previous,
            description: data.description,
        }));

    } catch (error) {
        console.error("Project description generation error:", error);
        setError(error.message);
    } finally {
        setGeneratingProjectDescription(false);
    }
};
    const addSkill = (skillName = skillInput) => {
    const skill = skillName.trim();

    if (!skill) return;

    const alreadyExists = formData.skills.some(
        (item) => item.toLowerCase() === skill.toLowerCase()
    );

    if (alreadyExists) {
        setSkillInput("");
        return;
    }

    setFormData((previous) => ({
        ...previous,
        skills: [...previous.skills, skill],
    }));

    setSkillInput("");
};

const removeSkill = (skillToRemove) => {
    setFormData((previous) => ({
        ...previous,
        skills: previous.skills.filter(
            (skill) =>
                skill.toLowerCase() !== skillToRemove.toLowerCase()
        ),
    }));
};

const toggleSkill = (skillName) => {
    const alreadySelected = formData.skills.some(
        (skill) => skill.toLowerCase() === skillName.toLowerCase()
    );

    if (alreadySelected) {
        removeSkill(skillName);
    } else {
        addSkill(skillName);
    }
};

const handleSkillKeyDown = (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        addSkill();
    }
};

const filteredSkillCategories = skillCatalog
    .map((group) => ({
        ...group,
        items: group.items.filter((skill) =>
            skill.name.toLowerCase().includes(skillSearch.toLowerCase())
        ),
    }))
    .filter((group) => group.items.length > 0);


    const handleProjectChange = (event)=>{
        const {name, value} = event.target;

        setNewProject((previous) => ({
            ...previous,
            [name]:value,
        }) );
    };

     
const handleCoverImageUpload = async (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        setError("Please select a valid image.");
        event.target.value = "";
        return;
    }

    try {
        setUploadingImage(true);
        setError("");

        const imageUrl = await uploadProjectImage(file);

        setNewProject((previous) => ({
            ...previous,
            image: imageUrl,
        }));
    } catch (error) {
        setError(error.message);
    } finally {
        setUploadingImage(false);
        event.target.value = "";
    }
};

const handleScreenshotsUpload = async (event) => {
    const files = Array.from(event.target.files);

    if (!files.length) return;

    if (files.some((file) => !file.type.startsWith("image/"))) {
        setError("Please select only image files.");
        event.target.value = "";
        return;
    }

    try {
        setUploadingScreenshots(true);
        setError("");

        const uploadedUrls = await Promise.all(
            files.map((file) => uploadProjectImage(file))
        );

        setNewProject((previous) => ({
            ...previous,
            images: [...previous.images, ...uploadedUrls],
        }));
    } catch (error) {
        setError(error.message);
    } finally {
        setUploadingScreenshots(false);
        event.target.value = "";
    }
};

const addScreenshotUrl = () => {
    const url = screenshotUrl.trim();

    if (!url) return;

    try {
        new URL(url);

        setNewProject((previous) => ({
            ...previous,
            images: [...previous.images, url],
        }));

        setScreenshotUrl("");
        setError("");
    } catch {
        setError("Please enter a valid screenshot URL.");
    }
};

const removeScreenshot = (indexToRemove) => {
    setNewProject((previous) => ({
        ...previous,
        images: previous.images.filter(
            (_, index) => index !== indexToRemove
        ),
    }));
};

const addProjectFeature = () => {
    if (!featureInput.title.trim()) {
        setError("Please enter a feature title.");
        return;
    }

    setNewProject((previous) => ({
        ...previous,
        features: [
            ...previous.features,
            {
                title: featureInput.title.trim(),
                description: featureInput.description.trim(),
            },
        ],
    }));

    setFeatureInput({
        title: "",
        description: "",
    });

    setError("");
};

const removeProjectFeature = (indexToRemove) => {
    setNewProject((previous) => ({
        ...previous,
        features: previous.features.filter(
            (_, index) => index !== indexToRemove
        ),
    }));
};

     
const addProject = () => {
    if (!newProject.title.trim()) {
        setError("Please enter a project title");
        return;
    }

    if (uploadingImage || uploadingScreenshots) {
        setError("Please wait until image uploads finish.");
        return;
    }

    const project = {
        ...newProject,
        title: newProject.title.trim(),
        tagline: newProject.tagline.trim(),
        description: newProject.description.trim(),
        technologies: newProject.technologies
            .split(",")
            .map((technology) => technology.trim())
            .filter(Boolean),
        images: newProject.images || [],
    };
   console.log("PROJECT BEFORE SAVING:", project);
 

    if (editProject !== null) {
        setFormData((previous) => ({
            ...previous,
            projects: previous.projects.map((item, index) =>
                index === editProject ? project : item
            ),
        }));

        setEditProject(null);
    } else {
        setFormData((previous) => ({
            ...previous,
            projects: [...previous.projects, project],
        }));
    }

    setNewProject({
        title: "",
        tagline: "",
        description: "",
        category: "Web Application",
        status: "Completed",
        technologies: "",
        image: "",
        images: [],
        featured: false,
        features: [],
        problem: "",
        solution: "",
        challenges: "",
        learning: "",
        duration: "",
        teamType: "Individual",
        github: "",
        liveDemo: "",
        videoDemo: "",
        documentation: "",
    });
      
   setFeatureInput({
    title: "",
    description: "",
            });

    setScreenshotUrl("");
    setError("");
};


    

const editProjects = (index) => {
    const project = formData.projects[index];

    setNewProject({
        title: project.title || "",
        tagline: project.tagline || "",
        description: project.description || "",
        category: project.category || "Web Application",
        status: project.status || "Completed",
        technologies: project.technologies
            ? project.technologies.join(", ")
            : "",
        image: project.image || "",
        images: project.images || [],
        featured: project.featured || false,
        features: project.features || [],
        problem: project.problem || "",
        solution: project.solution || "",
        challenges: project.challenges || "",
        learning: project.learning || "",
        duration: project.duration || "",
        teamType: project.teamType || "Individual",
        github: project.github || "",
        liveDemo: project.liveDemo || "",
        videoDemo: project.videoDemo || "",
        documentation: project.documentation || "",
    });
   setFeatureInput({
    title: "",
    description: "",
});
    setScreenshotUrl("");
    setEditProject(index);
};



    const removeProject = (indexToRemove) =>{
        setFormData((previous) => ({
            ...previous,
            projects: previous.projects.filter(
                (_, index) => index !== indexToRemove
            ),
        }));
        if(editProject === indexToRemove){
            setEditProject(null);

            setNewProject({
    title: "",
    tagline: "",
    description: "",
    category: "Web Application",
    status: "Completed",
    technologies: "",
    image: "",
    images: [],
    featured: false,
    features: [],
    problem: "",
    solution: "",
    challenges: "",
    learning: "",
    duration: "",
    teamType: "Individual",
    github: "",
    liveDemo: "",
    videoDemo: "",
    documentation: "",

            })

    setFeatureInput({
    title: "",
    description: "",
});
        }
    };

    const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!formData.title.trim()) {
        setError("Please enter a portfolio title");
        return;
    }

    try {
        setLoading(true);

        const portfolioData = {
            title: formData.title.trim(),
            headline: formData.headline.trim(),
            category: formData.category,
            about: formData.about.trim(),
            skills: formData.skills,
            projects: formData.projects,
            theme: formData.theme,
            isPublic,
        };

        let data;

        if(isEditMode){
            data = await updatePortfolio(
                portfolioId, 
                portfolioData
            );
        } else{
            data = await createPortfolio(portfolioData)
        }
        console.log("Portfolio saved", data)
        navigate("/preview",{
            state:{
                portfolioId: data.portfolio._id,
            }
        });
    } catch (error) {
        console.error("Portfolio error:", error);
        setError(error.message);
    } finally {
        setLoading(false);
    }
};

    
return (
    <main className="builder-page">

        {/* Builder Header */}
        <section className="builder-header">
            <button
                type="button"
                onClick={() => navigate("/create")}
            >
                ← Back
            </button>

            <h1>Build Your Portfolio</h1>

            <p>
                {selectedTemplate === "default"
                    ? "Starting from scratch"
                    : `Using ${selectedTemplate} template`
                }
            </p>
        </section>

        {/* Error Message */}
        {error && (
            <p className="builder-error">
                {error}
            </p>
        )}

        <div className="builder-workspace">
    <form onSubmit={handleSubmit}>

            {/* Basic Information */}
            <section className="builder-section">
                <h2>Basic Information</h2>

                <div>
                    <label htmlFor="title">
                        Portfolio Title
                    </label>

                    <input
                        id="title"
                        name="title"
                        type="text"
                        placeholder="e.g. Alexica's Portfolio"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label htmlFor="headline">
                        Headline
                    </label>

                    <input
                        id="headline"
                        name="headline"
                        type="text"
                        placeholder="e.g. Web Developer"
                        value={formData.headline}
                        onChange={handleChange}
                    />
                </div>
                 <div className="form-group">
                    <label>Portfolio Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                        }
                    >
                        <option value="Developer">Developer</option>
                        <option value="Designer">Designer</option>
                        <option value="Student">Student</option>
                        <option value="Creator">Creator</option>
                        <option value="Photographer">Photographer</option>
                        <option value="Freelancer">Freelancer</option>
                        <option value="Other">Other</option>
                    </select>
                    </div>

                <div>
                    <div className="about-heading">
                        <label htmlFor="about">
                            About Me
                        </label>

                        <button
                            type="button"
                            onClick={handleGenerateBio}
                            disabled={generatingBio}
                        >
                            {generatingBio ? "Generating..." : "✦ Generate with AI"}
                        </button>
                    </div>

                    <textarea
                        id="about"
                        name="about"
                        rows="6"
                        placeholder="Tell people about you..."
                        value={formData.about}
                        onChange={handleChange}
                    />
                </div>
            </section>

            {/* Skills */}
           {/* Skills Manager */}
<section className="builder-section skill-manager">

    <h2>Skills & Technologies</h2>

    <p className="skill-manager-description">
        Select the technologies and tools you use.
        Your skills will automatically appear in categories
        on your public portfolio.
    </p>

    {/* Selected Skills */}
    <div className="selected-skills-section">

        <div className="selected-skills-heading">
            <h3>Selected Skills</h3>
            <span>{formData.skills.length} selected</span>
        </div>

        <div className="skills-list">

            {formData.skills.length > 0 ? (
                formData.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                        {skill}

                        <button
                            type="button"
                            onClick={() => removeSkill(skill)}
                            aria-label={`Remove ${skill}`}
                        >
                            ×
                        </button>
                    </span>
                ))
            ) : (
                <p className="empty-skills">
                    No skills selected yet.
                </p>
            )}

        </div>
    </div>

    {/* Search Skills */}
    <div className="skill-search-section">

        <h3>Explore Technologies</h3>

        <input
            type="text"
            placeholder="Search React, JavaScript, Python..."
            value={skillSearch}
            onChange={(event) => setSkillSearch(event.target.value)}
        />

    </div>

    {/* Popular Skills */}
    <div className="skill-categories">

        {filteredSkillCategories.length > 0 ? (

            filteredSkillCategories.map((group) => (

                <div className="builder-skill-category" key={group.category}>

                    <h3>{group.category}</h3>

                    <div className="skill-options">

                        {group.items.map((skill) => {

                            const selected = formData.skills.some(
                                (item) =>
                                    item.toLowerCase() ===
                                    skill.name.toLowerCase()
                            );

                            return (
                                <button
                                    type="button"
                                    key={skill.name}
                                    className={`skill-option ${
                                        selected ? "selected" : ""
                                    }`}
                                    onClick={() => toggleSkill(skill.name)}
                                    aria-pressed={selected}
                                >

                                    <img
                                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}.svg`}
                                        alt=""
                                    />

                                    <span>{skill.name}</span>

                                    {selected && (
                                        <span className="skill-check">✓</span>
                                    )}

                                </button>
                            );
                        })}

                    </div>

                </div>

            ))

        ) : (
            <p className="empty-skills">
                No matching skills found. Add your own below.
            </p>
        )}

    </div>

    {/* Custom Skill */}
    <div className="custom-skill-section">

        <h3>Can't find your skill?</h3>

        <div className="skill-input-group">

            <input
                type="text"
                placeholder="Enter a custom skill..."
                value={skillInput}
                onChange={(event) => setSkillInput(event.target.value)}
                onKeyDown={handleSkillKeyDown}
            />

            <button
                type="button"
                onClick={() => addSkill()}
            >
                + Add Skill
            </button>

        </div>

    </div>

</section>

            {/* Projects */}
            <section className="builder-section">
                <h2>Projects</h2>

                <div>
                    <label htmlFor="projectTitle">
                        Project Title
                    </label>

                    <input
                        id="projectTitle"
                        name="title"
                        type="text"
                        placeholder="e.g. Food Delivery App"
                        value={newProject.title}
                        onChange={handleProjectChange}
                    />
                </div>

                <div className="project-description-field">
                    <div className="project-description-heading">
                        <label htmlFor="projectDescription">
                            Description
                        </label>

                        <button
                            type="button"
                            onClick={handleGenerateProjectDescription}
                            disabled={generatingProjectDescription}
                        >
                            {generatingProjectDescription
                                ? "Generating..."
                                : "✦ Generate with AI"}
                        </button>
                    </div>

                    <textarea
                        id="projectDescription"
                        name="description"
                        rows="4"
                        placeholder="Describe your project..."
                        value={newProject.description}
                        onChange={handleProjectChange}
                    />
                </div>
                

{/* Project Tagline */}
<div>
    <label htmlFor="projectTagline">Project Tagline</label>
    <input
        id="projectTagline"
        name="tagline"
        type="text"
        placeholder="A short, catchy description of your project"
        value={newProject.tagline}
        onChange={handleProjectChange}
    />
</div>

{/* Category */}
<div>
    <label htmlFor="projectCategory">Project Category</label>
    <select
        id="projectCategory"
        name="category"
        value={newProject.category}
        onChange={handleProjectChange}
    >
        <option value="Web Application">Web Application</option>
        <option value="Mobile Application">Mobile Application</option>
        <option value="AI / ML">AI / ML</option>
        <option value="Game">Game</option>
        <option value="Desktop Application">Desktop Application</option>
        <option value="API / Backend">API / Backend</option>
        <option value="Other">Other</option>
    </select>
</div>

{/* Status */}
<div>
    <label htmlFor="projectStatus">Project Status</label>
    <select
        id="projectStatus"
        name="status"
        value={newProject.status}
        onChange={handleProjectChange}
    >
        <option value="Completed">Completed</option>
        <option value="In Progress">In Progress</option>
    </select>
</div>

{/* Duration */}
<div>
    <label htmlFor="projectDuration">Development Duration</label>
    <input
        id="projectDuration"
        name="duration"
        type="text"
        placeholder="e.g. 2 months"
        value={newProject.duration}
        onChange={handleProjectChange}
    />
</div>

{/* Team Type */}
<div>
    <label htmlFor="teamType">Development Type</label>
    <select
        id="teamType"
        name="teamType"
        value={newProject.teamType}
        onChange={handleProjectChange}
    >
        <option value="Individual">Individual Project</option>
        <option value="Team">Team Project</option>
    </select>
</div>

{/* Featured Project */}
<div>
    <label>
        <input
            type="checkbox"
            name="featured"
            checked={newProject.featured}
            onChange={(event) =>
                setNewProject((previous) => ({
                    ...previous,
                    featured: event.target.checked,
                }))
            }
        />
        Mark as Featured Project
    </label>
</div>

{/* Development Story */}
<div>
    <label htmlFor="projectProblem">Problem</label>
    <textarea
        id="projectProblem"
        name="problem"
        rows="3"
        placeholder="What problem were you trying to solve?"
        value={newProject.problem}
        onChange={handleProjectChange}
    />
</div>

<div>
    <label htmlFor="projectSolution">Solution</label>
    <textarea
        id="projectSolution"
        name="solution"
        rows="3"
        placeholder="How does your project solve that problem?"
        value={newProject.solution}
        onChange={handleProjectChange}
    />
</div>

<div>
    <label htmlFor="projectChallenges">Challenges Faced</label>
    <textarea
        id="projectChallenges"
        name="challenges"
        rows="3"
        placeholder="What challenges did you face while developing it?"
        value={newProject.challenges}
        onChange={handleProjectChange}
    />
</div>

<div>
    <label htmlFor="projectLearning">What You Learned</label>
    <textarea
        id="projectLearning"
        name="learning"
        rows="3"
        placeholder="What did you learn from this project?"
        value={newProject.learning}
        onChange={handleProjectChange}
    />
</div>

    
{/* Key Project Features */}
<div className="project-features-section">
    <h3>Key Features</h3>
    <p>Highlight the important things your project can do.</p>

    <input
        type="text"
        placeholder="Feature title"
        value={featureInput.title}
        onChange={(event) =>
            setFeatureInput((previous) => ({
                ...previous,
                title: event.target.value,
            }))
        }
    />

    <textarea
        rows="2"
        placeholder="Explain this feature..."
        value={featureInput.description}
        onChange={(event) =>
            setFeatureInput((previous) => ({
                ...previous,
                description: event.target.value,
            }))
        }
    />

    <button type="button" onClick={addProjectFeature}>
        + Add Feature
    </button>

    <div className="project-features-list">
        {newProject.features.map((feature, index) => (
            <article key={index}>
                <strong>{feature.title}</strong>
                <p>{feature.description}</p>

                <button
                    type="button"
                    onClick={() => removeProjectFeature(index)}
                >
                    Remove
                </button>
            </article>
        ))}
    </div>
</div>

{/* Video Demo */}
<div>
    <label htmlFor="videoDemo">Video Demo URL (Optional)</label>
    <input
        id="videoDemo"
        name="videoDemo"
        type="url"
        placeholder="https://youtube.com/..."
        value={newProject.videoDemo}
        onChange={handleProjectChange}
    />
</div>

{/* Documentation */}
<div>
    <label htmlFor="documentation">
        Documentation URL (Optional)
    </label>
    <input
        id="documentation"
        name="documentation"
        type="url"
        placeholder="https://..."
        value={newProject.documentation}
        onChange={handleProjectChange}
    />
</div>



                <div>
                    <label htmlFor="technologies">
                        Technologies
                    </label>

                    <input
                        id="technologies"
                        name="technologies"
                        type="text"
                        placeholder="e.g. React, Node.js"
                        value={newProject.technologies}
                        onChange={handleProjectChange}
                    />

                    <small>
                        Separate technologies with commas.
                    </small>
                </div>

                <div>
                    <label htmlFor="github">
                        GitHub URL
                    </label>

                    <input
                        id="github"
                        name="github"
                        type="url"
                        placeholder="https://github.com/..."
                        value={newProject.github}
                        onChange={handleProjectChange}
                    />
                </div>

                <div>
                    <label htmlFor="liveDemo">
                        Live Demo URL
                    </label>

                    <input
                        id="liveDemo"
                        name="liveDemo"
                        type="url"
                        placeholder="https://..."
                        value={newProject.liveDemo}
                        onChange={handleProjectChange}
                    />
                </div>
      
{/* Project Cover Image */}
<div className="project-image-section">
    <h3>Project Cover Image</h3>
    <p>Choose the main screenshot visitors will see on your portfolio.</p>

    <input
        type="file"
        accept="image/*"
        onChange={handleCoverImageUpload}
        disabled={uploadingImage}
    />

    {uploadingImage && <p>Uploading cover image...</p>}

    <input
        type="url"
        name="image"
        placeholder="Or paste cover image URL..."
        value={newProject.image}
        onChange={handleProjectChange}
    />

    {newProject.image && (
        <div className="project-cover-preview">
            <img src={newProject.image} alt="Project cover preview" />

            <button
                type="button"
                onClick={() =>
                    setNewProject((previous) => ({
                        ...previous,
                        image: "",
                    }))
                }
            >
                Remove Cover
            </button>
        </div>
    )}
</div>

{/* Additional Project Screenshots */}
<div className="project-image-section">
    <h3>Additional Screenshots</h3>
    <p>Add more screenshots to showcase different parts of your project.</p>

    <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleScreenshotsUpload}
        disabled={uploadingScreenshots}
    />

    {uploadingScreenshots && <p>Uploading screenshots...</p>}

    <div className="screenshot-url-input">
        <input
            type="url"
            placeholder="Paste another screenshot URL..."
            value={screenshotUrl}
            onChange={(event) => setScreenshotUrl(event.target.value)}
        />

        <button
            type="button"
            onClick={addScreenshotUrl}
        >
            + Add URL
        </button>
    </div>

    <div className="project-screenshots-preview">
        {newProject.images.map((image, index) => (
            <div className="project-screenshot-item" key={`${image}-${index}`}>
                <img src={image} alt={`Project screenshot ${index + 1}`} />

                <button
                    type="button"
                    onClick={() => removeScreenshot(index)}
                >
                    ×
                </button>
            </div>
        ))}
    </div>
    
</div>

                <button
                    type="button"
                    onClick={addProject}
                >
                    {editProject !== null
                        ? "Update Project"
                        : "+ Add Project"
                    }
                </button>
            </section>

                
{/* Added Projects */}
{formData.projects.length > 0 && (
    <section className="builder-section">
        <h2>Added Projects</h2>

        <div className="projects-list">
            {formData.projects.map((project, index) => (
                <article className="project-item" key={index}>

                    {project.image && (
                        <div className="project-item-image">
                            <img
                                src={project.image}
                                alt={project.title}
                            />
                        </div>
                    )}

                    <div className="project-item-content">
                        <div className="project-item-heading">
                            <h3>{project.title}</h3>

                            {project.featured && (
                                <span className="featured-label">
                                    Featured
                                </span>
                            )}
                        </div>

                        {project.tagline && (
                            <p>{project.tagline}</p>
                        )}

                        <div className="project-item-meta">
                            <span>{project.category || "Other"}</span>
                            <span>{project.status || "Completed"}</span>
                        </div>

                        <p>{project.description}</p>

                        {project.technologies?.length > 0 && (
                            <p>
                                <strong>Technologies:</strong>{" "}
                                {project.technologies.join(", ")}
                            </p>
                        )}

                        {project.images?.length > 0 && (
                            <p>
                                <strong>Additional screenshots:</strong>{" "}
                                {project.images.length}
                            </p>
                        )}

                        {project.features?.length > 0 && (
                            <p>
                                <strong>Key features:</strong>{" "}
                                {project.features.length}
                            </p>
                        )}

                        <div className="project-item-actions">
                            <button
                                type="button"
                                onClick={() => editProjects(index)}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => removeProject(index)}
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    </section>
)}

 {isEditMode && (
    <ResumeManager
        portfolio={{
            _id: portfolioId,
            resume: resumeData,
        }}
        onResumeUploaded={(resume) => setResumeData(resume)}
    />
)}

            {/* Submit */}
            <section className="builder-submit">
                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading
                        ? isEditMode
                            ? "Updating Portfolio..."
                            : "Creating Portfolio..."
                        : isEditMode
                            ? "Update Portfolio"
                            : "Save & Continue"
                    }
                </button>
            </section>
    </form>

    <BuilderPreview 
     formData={formData}
     template={formData.theme}
      />
</div>
    </main>
);


}

export default Builder;