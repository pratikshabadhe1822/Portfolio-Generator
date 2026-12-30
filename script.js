
// ======================================
// 1. GET HTML ELEMENTS
// ======================================

const formInputs = document.querySelectorAll(
    ".editor-panel input, .editor-panel textarea"
);

const portfolioPreview =
    document.getElementById("portfolioPreview");

const saveStatus =
    document.getElementById("saveStatus");

const downloadBtn =
    document.getElementById("downloadBtn");

const projectInputs =
    document.getElementById("projectInputs");


// ======================================
// 2. DEFAULT PROFILE IMAGE
// ======================================

const defaultImage =
    "https://placehold.co/140x140/252541/ffffff?text=Profile";

let profilePhoto = defaultImage;


// ======================================
// 3. GET SAFE HTML
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(char) {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[char];

    });

}


// ======================================
// 4. VALIDATE URL
// ======================================

function safeURL(value) {

    try {

        const url = new URL(value);

        if (url.protocol === "http:" ||
            url.protocol === "https:") {

            return url.href;

        }

    } catch (error) {

        return "";

    }

    return "";

}


// ======================================
// 5. GET FORM DATA
// ======================================

function getPortfolioData() {

    const data = {

        name: document.getElementById("name").value.trim(),

        designation:
            document.getElementById("designation").value.trim(),

        about:
            document.getElementById("about").value.trim(),

        skills:
            document.getElementById("skills").value,

        education:
            document.getElementById("education").value,

        email:
            document.getElementById("email").value.trim(),

        phone:
            document.getElementById("phone").value.trim(),

        github:
            document.getElementById("github").value.trim(),

        linkedin:
            document.getElementById("linkedin").value.trim(),

        image: profilePhoto,

        projects: []

    };


    // Collect all project details

    const projectCards =
        document.querySelectorAll(".project-input");

    projectCards.forEach(function(card) {

        const title =
            card.querySelector(".project-title").value.trim();

        const description =
            card.querySelector(".project-description").value.trim();

        const link =
            card.querySelector(".project-link").value.trim();

        if (title || description || link) {

            data.projects.push({

                title: title,

                description: description,

                link: link

            });

        }

    });

    return data;

}


// ======================================
// 6. LIVE PORTFOLIO GENERATION
// ======================================

function generatePortfolio() {

    const data = getPortfolioData();


    // Update name

    document.getElementById("previewName").textContent =
        data.name || "Your Name";


    // Update designation

    document.getElementById("previewDesignation").textContent =
        data.designation || "Your Professional Title";


    // Update about section

    document.getElementById("previewAbout").textContent =
        data.about || "Your introduction will appear here.";


    // Update profile image

    document.getElementById("previewImage").src =
        data.image;


    // Update footer

    document.getElementById("footerName").textContent =
        data.name || "Your Name";


    // ==================================
    // GENERATE SKILLS
    // ==================================

    const skillsContainer =
        document.getElementById("previewSkills");

    skillsContainer.innerHTML = "";

    const skillArray = data.skills
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");

    if (skillArray.length === 0) {

        skillsContainer.innerHTML =
            "<span>No skills added</span>";

    } else {

        skillArray.forEach(function(skill) {

            const span = document.createElement("span");

            span.textContent = skill;

            skillsContainer.appendChild(span);

        });

    }


    // ==================================
    // GENERATE EDUCATION
    // ==================================

    const educationContainer =
        document.getElementById("previewEducation");

    educationContainer.innerHTML = "";

    const educationArray = data.education
        .split("\n")
        .map(item => item.trim())
        .filter(item => item !== "");

    if (educationArray.length === 0) {

        educationContainer.innerHTML =
            "<p>Education details will appear here.</p>";

    } else {

        educationArray.forEach(function(item) {

            const div = document.createElement("div");

            div.className = "education-item";

            const p = document.createElement("p");

            p.textContent = item;

            div.appendChild(p);

            educationContainer.appendChild(div);

        });

    }


    // ==================================
    // GENERATE PROJECTS
    // ==================================

    const projectContainer =
        document.getElementById("previewProjects");

    projectContainer.innerHTML = "";

    if (data.projects.length === 0) {

        projectContainer.innerHTML =
            "<p>Your projects will appear here.</p>";

    } else {

        data.projects.forEach(function(project) {

            const div = document.createElement("div");

            div.className = "preview-project-card";


            const title = document.createElement("h3");

            title.textContent =
                project.title || "Untitled Project";


            const description = document.createElement("p");

            description.textContent =
                project.description || "No description provided.";


            div.appendChild(title);

            div.appendChild(description);


            const projectURL = safeURL(project.link);

            if (projectURL) {

                const link = document.createElement("a");

                link.href = projectURL;

                link.target = "_blank";

                link.rel = "noopener noreferrer";

                link.textContent = "View Project ↗";

                div.appendChild(link);

            }

            projectContainer.appendChild(div);

        });

    }


    // ==================================
    // GENERATE CONTACT INFORMATION
    // ==================================

    const contactContainer =
        document.getElementById("previewContact");

    contactContainer.innerHTML = "";


    function addContact(label, value, href) {

        if (!value) return;

        const link = document.createElement("a");

        link.textContent = label + ": " + value;

        link.href = href;

        if (href.startsWith("http")) {

            link.target = "_blank";

            link.rel = "noopener noreferrer";

        }

        contactContainer.appendChild(link);

    }


    if (data.email &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {

        addContact(
            "Email",
            data.email,
            "mailto:" + data.email
        );

    }

    if (data.phone) {

        const phone = data.phone.replace(/[^\d+]/g, "");

        if (/^\+?\d{7,15}$/.test(phone)) {

            addContact(
                "Phone",
                data.phone,
                "tel:" + phone
            );

        }

    }

    const githubURL = safeURL(data.github);

    if (githubURL) {

        addContact(
            "GitHub",
            "Visit Profile",
            githubURL
        );

    }

    const linkedinURL = safeURL(data.linkedin);

    if (linkedinURL) {

        addContact(
            "LinkedIn",
            "Visit Profile",
            linkedinURL
        );

    }

    if (contactContainer.children.length === 0) {

        contactContainer.textContent =
            "Add your contact information.";

    }


    // Update year

    document.getElementById("currentYear").textContent =
        new Date().getFullYear();

}


// ======================================
// 7. LIVE EDITING
// ======================================

formInputs.forEach(function(input) {

    input.addEventListener("input", function() {

        generatePortfolio();

        savePortfolio();

    });

});


// ======================================
// 8. PROFILE PHOTO UPLOAD
// ======================================

const profileImageInput =
    document.getElementById("profileImage");

profileImageInput.addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {

        alert("Please select a JPG, PNG or WEBP image.");

        this.value = "";

        return;

    }

    if (file.size > 2 * 1024 * 1024) {

        alert("Image size should be less than 2 MB.");

        this.value = "";

        return;

    }

    const reader = new FileReader();

    reader.onload = function(event) {

        profilePhoto = event.target.result;

        generatePortfolio();

        savePortfolio();

    };

    reader.onerror = function() {

        alert("Unable to read the selected image.");

    };

    reader.readAsDataURL(file);

});


// ======================================
// 9. ADD NEW PROJECT
// ======================================

const addProjectBtn =
    document.getElementById("addProjectBtn");

addProjectBtn.addEventListener("click", function() {

    const projectDiv = document.createElement("div");

    projectDiv.className = "project-input";

    projectDiv.innerHTML = `

        <label>Project Title</label>

        <input type="text"
               class="project-title"
               placeholder="Enter project title">

        <label>Project Description</label>

        <textarea class="project-description"
                  placeholder="Describe your project"></textarea>

        <label>Project Link</label>

        <input type="url"
               class="project-link"
               placeholder="https://example.com">

        <button type="button" class="remove-project">
            Remove Project
        </button>

    `;

    projectInputs.appendChild(projectDiv);

    saveStatus.textContent = "Unsaved changes";

});


// ======================================
// 10. REMOVE PROJECT
// ======================================

projectInputs.addEventListener("click", function(event) {

    if (event.target.classList.contains("remove-project")) {

        event.target.closest(".project-input").remove();

        generatePortfolio();

        savePortfolio();

    }

});


// Update preview when project inputs change

projectInputs.addEventListener("input", function() {

    generatePortfolio();

    savePortfolio();

});


// ======================================
// 11. CHANGE PORTFOLIO THEME
// ======================================

const themeButtons =
    document.querySelectorAll(".theme-btn");

themeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedTheme = this.dataset.theme;

        // Remove previous theme classes

        portfolioPreview.classList.remove(
            "theme-dark",
            "theme-light",
            "theme-minimal",
            "theme-creative"
        );

        // Apply selected theme

        portfolioPreview.classList.add(
            "theme-" + selectedTheme
        );

        // Update active button

        themeButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        this.classList.add("active");

        savePortfolio();

    });

});


// ======================================
// 12. SAVE PORTFOLIO IN LOCAL STORAGE
// ======================================

let saveTimer;

function savePortfolio() {

    saveStatus.textContent = "Saving...";

    clearTimeout(saveTimer);

    saveTimer = setTimeout(function() {

        const data = getPortfolioData();

        const selectedTheme =
            portfolioPreview.classList.contains("theme-light")
                ? "light"
                : portfolioPreview.classList.contains("theme-minimal")
                    ? "minimal"
                    : portfolioPreview.classList.contains("theme-creative")
                        ? "creative"
                        : "dark";

        const savedData = {

            ...data,

            theme: selectedTheme

        };

        try {

            localStorage.setItem(
                "portifyPortfolio",
                JSON.stringify(savedData)
            );

            saveStatus.textContent = "✓ All changes saved";

        } catch (error) {

            saveStatus.textContent = "Storage full - export your data";

        }

    }, 500);

}


// ======================================
// 13. RESTORE SAVED PORTFOLIO
// ======================================

function loadPortfolio() {

    const savedData =
        localStorage.getItem("portifyPortfolio");

    if (!savedData) {

        generatePortfolio();

        return;

    }

    try {

        const data = JSON.parse(savedData);

        document.getElementById("name").value =
            data.name || "";

        document.getElementById("designation").value =
            data.designation || "";

        document.getElementById("about").value =
            data.about || "";

        document.getElementById("skills").value =
            data.skills || "";

        document.getElementById("education").value =
            data.education || "";

        document.getElementById("email").value =
            data.email || "";

        document.getElementById("phone").value =
            data.phone || "";

        document.getElementById("github").value =
            data.github || "";

        document.getElementById("linkedin").value =
            data.linkedin || "";


        // Restore profile image

        if (typeof data.image === "string" &&
            data.image.startsWith("data:image/")) {

            profilePhoto = data.image;

        }


        // Restore projects

        if (Array.isArray(data.projects) &&
            data.projects.length > 0) {

            projectInputs.innerHTML = "";

            data.projects.forEach(function(project) {

                const div = document.createElement("div");

                div.className = "project-input";

                div.innerHTML = `

                    <label>Project Title</label>

                    <input type="text"
                           class="project-title">

                    <label>Project Description</label>

                    <textarea class="project-description"></textarea>

                    <label>Project Link</label>

                    <input type="url"
                           class="project-link">

                    <button type="button"
                            class="remove-project">
                        Remove Project
                    </button>

                `;

                div.querySelector(".project-title").value =
                    project.title || "";

                div.querySelector(".project-description").value =
                    project.description || "";

                div.querySelector(".project-link").value =
                    project.link || "";

                projectInputs.appendChild(div);

            });

        }


        // Restore theme

        const theme = [
            "dark",
            "light",
            "minimal",
            "creative"
        ].includes(data.theme) ? data.theme : "dark";

        portfolioPreview.classList.remove(
            "theme-dark",
            "theme-light",
            "theme-minimal",
            "theme-creative"
        );

        portfolioPreview.classList.add("theme-" + theme);

        themeButtons.forEach(function(button) {

            button.classList.toggle(
                "active",
                button.dataset.theme === theme
            );

        });


        generatePortfolio();

        saveStatus.textContent = "✓ Previous work restored";

    } catch (error) {

        console.error("Unable to restore portfolio:", error);

        saveStatus.textContent = "Could not restore saved data";

        generatePortfolio();

    }

}


// ======================================
// 14. EXPORT PORTFOLIO AS PDF
// ======================================

downloadBtn.addEventListener("click", function() {

    if (typeof html2pdf === "undefined") {

        alert("PDF library could not load. Check your internet connection.");

        return;

    }

    const name =
        document.getElementById("name").value.trim();

    if (!name) {

        alert("Please enter your name before exporting.");

        return;

    }

    const options = {

        margin: 10,

        filename: name.replace(/[^a-z0-9_-]/gi, "_")
                  + "_Portfolio.pdf",

        image: {
            type: "jpeg",
            quality: 0.98
        },

        html2canvas: {

            scale: 2,

            useCORS: true,

            backgroundColor: null

        },

        jsPDF: {

            unit: "mm",

            format: "a4",

            orientation: "portrait"

        }

    };

    downloadBtn.textContent = "Generating PDF...";

    downloadBtn.disabled = true;

    html2pdf()

        .set(options)

        .from(portfolioPreview)

        .save()

        .then(function() {

            downloadBtn.textContent = "↓ Export PDF";

            downloadBtn.disabled = false;

        })

        .catch(function(error) {

            console.error("PDF export error:", error);

            alert("Unable to generate PDF.");

            downloadBtn.textContent = "↓ Export PDF";

            downloadBtn.disabled = false;

        });

});


// ======================================
// 15. INITIALIZE APPLICATION
// ======================================

loadPortfolio();
