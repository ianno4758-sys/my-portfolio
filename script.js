/* =========================================
   1. LOADING SCREEN FAILSAFE
========================================= */

let loadingInterval = null;

function hidePageLoader() {
    const loader = document.getElementById("page-loader");
    const progressBar = document.getElementById("loader-progress-bar");
    const percentage = document.getElementById("loader-percentage");

    if (loadingInterval) {
        clearInterval(loadingInterval);
        loadingInterval = null;
    }

    if (progressBar) {
        progressBar.style.width = "100%";
    }

    if (percentage) {
        percentage.textContent = "100%";
    }

    if (loader) {
        loader.classList.add("loader-hidden");
    }
}

// Hide shortly after all page resources finish loading.
window.addEventListener("load", () => {
    setTimeout(hidePageLoader, 500);
});

// Emergency fallback if the page gets stuck.
setTimeout(hidePageLoader, 5500);


/* =========================================
   2. WAIT FOR THE PAGE TO LOAD
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       3. PREMIUM LOADING SCREEN
    ===================================== */

    const loader = document.getElementById("page-loader");
    const progressBar = document.getElementById("loader-progress-bar");
    const percentage = document.getElementById("loader-percentage");

    if (loader && progressBar && percentage) {

        let progress = 0;

        loadingInterval = setInterval(() => {

            progress += Math.floor(Math.random() * 8) + 3;

            if (progress >= 100) {
                progress = 100;
                clearInterval(loadingInterval);
                loadingInterval = null;
            }

            progressBar.style.width = progress + "%";
            percentage.textContent = progress + "%";

            if (progress === 100) {
                setTimeout(hidePageLoader, 400);
            }

        }, 100);

    } else if (loader) {

        hidePageLoader();

    }


    /* =====================================
       4. HERO TYPING ANIMATION
    ===================================== */

    const typingElement = document.getElementById("typing");

    if (typingElement) {

        const words = [
            "Web Developer",
            "Creative Thinker",
            "Future Full-Stack Developer"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentWord = words[wordIndex];

            if (deleting) {
                characterIndex--;
            } else {
                characterIndex++;
            }

            typingElement.textContent =
                currentWord.substring(0, characterIndex);

            let speed = deleting ? 50 : 100;

            if (!deleting && characterIndex === currentWord.length) {

                deleting = true;
                speed = 1500;

            } else if (deleting && characterIndex === 0) {

                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                speed = 400;

            }

            setTimeout(typeEffect, speed);

        }

        typeEffect();

    }


    /* =====================================
       5. DARK / LIGHT THEME TOGGLE
    ===================================== */

    const themeButton = document.getElementById("theme-toggle");

    function updateThemeButton() {

        if (!themeButton) return;

        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "🌙 Dark Mode";
        } else {
            themeButton.textContent = "☀️ Light Mode";
        }

    }

    if (themeButton) {

        let savedTheme = null;

        try {
            savedTheme = localStorage.getItem("portfolio-theme");
        } catch (error) {
            console.warn("Theme preference could not be loaded.");
        }

        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
        }

        updateThemeButton();

        themeButton.addEventListener("click", () => {

            document.body.classList.toggle("light-mode");

            const isLight =
                document.body.classList.contains("light-mode");

            try {
                localStorage.setItem(
                    "portfolio-theme",
                    isLight ? "light" : "dark"
                );
            } catch (error) {
                console.warn("Theme preference could not be saved.");
            }

            updateThemeButton();

        });

    }


    /* =====================================
       6. SKILL PROGRESS BARS
    ===================================== */

    const skillBars = document.querySelectorAll(".skill-progress");

    function animateSkillBars() {

        skillBars.forEach(bar => {

            const level = Number(bar.dataset.level);

            if (Number.isFinite(level)) {
                bar.style.width = Math.min(100, Math.max(0, level)) + "%";
            }

        });

    }

    if ("IntersectionObserver" in window) {

        const skillsSection = document.getElementById("skills");

        if (skillsSection) {

            const skillObserver = new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateSkillBars();
                        skillObserver.disconnect();

                    }

                });

            }, { threshold: 0.2 });

            skillObserver.observe(skillsSection);

        } else {
            animateSkillBars();
        }

    } else {
        animateSkillBars();
    }


    /* =====================================
       7. SKILL PERCENTAGE COUNTERS
    ===================================== */

    const counters = document.querySelectorAll(".skill-percentage");

    function animateCounter(counter) {

        const target = Number(counter.dataset.target);

        if (!Number.isFinite(target)) return;

        let current = 0;

        const duration = 1200;
        const interval = 20;
        const increment = target / (duration / interval);

        const counterInterval = setInterval(() => {

            current += increment;

            if (current >= target) {

                current = target;
                clearInterval(counterInterval);

            }

            counter.textContent = Math.floor(current) + "%";

        }, interval);

    }

    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);

                }

            });

        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    } else {

        counters.forEach(animateCounter);

    }


    /* =====================================
       8. SKILL SEARCH AND CATEGORY FILTERS
    ===================================== */

    const skillSearch = document.getElementById("skill-search");
    const skillCards = document.querySelectorAll(".skill-card");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const noSkillsMessage = document.getElementById("no-skills-found");

    let activeSkillFilter = "all";

    function getSkillCategory(card) {

        const title =
            card.querySelector("summary")?.textContent.toLowerCase() || "";

        const content = card.textContent.toLowerCase();

        if (
            title.includes("html") ||
            title.includes("css") ||
            title.includes("javascript") ||
            title.includes("frontend")
        ) {
            return "frontend";
        }

        if (
            title.includes("python") ||
            title.includes("backend") ||
            title.includes("database") ||
            content.includes("django") ||
            content.includes("flask") ||
            content.includes("express")
        ) {
            return "backend";
        }

        if (
            title.includes("version control") ||
            title.includes("development tools") ||
            title.includes("deployment") ||
            content.includes("github") ||
            content.includes("vs code")
        ) {
            return "tools";
        }

        if (
            title.includes("practices") ||
            content.includes("debugging") ||
            content.includes("problem solving")
        ) {
            return "practices";
        }

        return "all";

    }

    function filterSkills() {

        const searchTerm = skillSearch
            ? skillSearch.value.toLowerCase().trim()
            : "";

        let visibleCount = 0;

        skillCards.forEach(card => {

            const cardText = card.textContent.toLowerCase();

            const matchesSearch = cardText.includes(searchTerm);

            const category = getSkillCategory(card);

            const matchesCategory =
                activeSkillFilter === "all" ||
                category === activeSkillFilter;

            const shouldShow = matchesSearch && matchesCategory;

            card.style.display = shouldShow ? "" : "none";

            if (shouldShow) {
                visibleCount++;
            }

        });

        if (noSkillsMessage) {

            noSkillsMessage.style.display =
                visibleCount === 0 ? "block" : "none";

        }

    }

    if (skillSearch) {
        skillSearch.addEventListener("input", filterSkills);
    }

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            activeSkillFilter = button.dataset.filter || "all";

            filterSkills();

        });

    });


    /* =====================================
       9. PROJECT SEARCH
    ===================================== */

    const projectSearch = document.getElementById("project-search");
    const projectCards = document.querySelectorAll(".project-card");

    if (projectSearch) {

        projectSearch.addEventListener("input", () => {

            const searchTerm = projectSearch.value.toLowerCase().trim();

            projectCards.forEach(card => {

                const projectName =
                    card.dataset.projectName || card.textContent;

                const matches =
                    projectName.toLowerCase().includes(searchTerm);

                card.style.display = matches ? "" : "none";

            });

        });

    }


    /* =====================================
       10. RANDOM PROJECT PICKER
    ===================================== */

    const pickProjectButton =
        document.getElementById("pick-project-btn");

    const projectPickResult =
        document.getElementById("project-pick-result");

    const projectReasons = [

        "I enjoyed building the interactive features and bringing the page to life with JavaScript.",

        "This project gave me an opportunity to practise responsive design and improve my CSS skills.",

        "I enjoyed turning a simple idea into a real website that people can explore.",

        "Building this helped me understand how HTML, CSS and JavaScript work together.",

        "It represents my progress as I work towards becoming a full-stack developer."

    ];

    if (pickProjectButton && projectPickResult) {

        pickProjectButton.addEventListener("click", () => {

            const projects = Array.from(projectCards).filter(
                project => project.style.display !== "none"
            );

            if (projects.length === 0) {

                projectPickResult.textContent =
                    "No projects found. Clear your search and try again.";

                return;

            }

            const randomProject =
                projects[Math.floor(Math.random() * projects.length)];

            const randomReason =
                projectReasons[
                    Math.floor(Math.random() * projectReasons.length)
                ];

            const projectName =
                randomProject.querySelector("h3")?.textContent ||
                "My project";

            projectCards.forEach(card => {
                card.classList.remove("project-highlight");
            });

            randomProject.classList.add("project-highlight");

            randomProject.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            projectPickResult.textContent =
                "🎯 Your pick: " + projectName + ". " + randomReason;

        });

    }


    /* =====================================
       11. INTERACTIVE CASE STUDY
    ===================================== */

    const caseTabs = document.querySelectorAll(".case-tab");

    const caseContent =
        document.getElementById("case-study-content");

    const caseStudies = {

        problem:
            "I wanted one place to introduce myself, show what I was learning, and make it easy for people to contact me.",

        approach:
            "I used HTML to structure the page, CSS to create its appearance and responsive layouts, and JavaScript to add interactive features.",

        result:
            "I created a personal portfolio with a responsive design, interactive skills section, theme switcher, project showcase and contact information."

    };

    caseTabs.forEach(tab => {

        tab.addEventListener("click", () => {

            caseTabs.forEach(button => {

                button.classList.remove("active");
                button.setAttribute("aria-selected", "false");

            });

            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            const selectedCase = tab.dataset.case;

            if (caseContent && caseStudies[selectedCase]) {

                caseContent.textContent = caseStudies[selectedCase];

            }

        });

    });


    /* =====================================
       12. SECRET TERMINAL
    ===================================== */

    const terminalForm = document.getElementById("terminal-form");
    const terminalInput = document.getElementById("terminal-input");
    const terminalOutput = document.getElementById("terminal-output");

    const terminalCommands = {

        help:
            "Available commands:\nhelp - Show commands\nprojects - View projects\nabout - Learn about Ian\nskills - View technical skills\ncontact - Find contact information\nclear - Clear the terminal",

        projects:
            "Current project: My Personal Portfolio\nBuilt with HTML, CSS and JavaScript.",

        about:
            "I'm Ian Njuguna, an aspiring web developer working towards becoming a professional full-stack developer.",

        skills:
            "Featured technologies: HTML, CSS, JavaScript and Python.",

        contact:
            "You can reach me using the contact section of this portfolio.",

        clear:
            ""

    };

    if (terminalForm && terminalInput && terminalOutput) {

        terminalForm.addEventListener("submit", event => {

            event.preventDefault();

            const command = terminalInput.value
                .toLowerCase()
                .trim();

            if (!command) return;

            const commandLine = document.createElement("p");

            commandLine.textContent =
                "visitor@ian:~$ " + command;

            terminalOutput.appendChild(commandLine);

            const response = document.createElement("p");

            if (command === "clear") {

                terminalOutput.replaceChildren();

            } else if (terminalCommands[command] !== undefined) {

                response.textContent = terminalCommands[command];

                terminalOutput.appendChild(response);

            } else {

                response.textContent =
                    "Command not found. Type 'help' to see available commands.";

                terminalOutput.appendChild(response);

            }

            terminalInput.value = "";

            terminalOutput.scrollTop =
                terminalOutput.scrollHeight;

        });

    }


    /* =====================================
       13. GUESTBOOK
    ===================================== */

    const guestbookForm = document.getElementById("guestbook-form");
    const guestName = document.getElementById("guest-name");
    const guestMessage = document.getElementById("guest-message");
    const guestbookEntries = document.getElementById("guestbook-entries");

    const GUESTBOOK_KEY = "ian-portfolio-guestbook";

    function getGuestbookMessages() {

        try {

            const savedMessages =
                localStorage.getItem(GUESTBOOK_KEY);

            const messages = savedMessages
                ? JSON.parse(savedMessages)
                : [];

            return Array.isArray(messages) ? messages : [];

        } catch (error) {

            return [];

        }

    }

    function displayGuestbook() {

        if (!guestbookEntries) return;

        const messages = getGuestbookMessages();

        guestbookEntries.replaceChildren();

        messages.slice(-5).reverse().forEach(message => {

            const item = document.createElement("li");

            const name = document.createElement("strong");
            const text = document.createElement("span");

            name.textContent = message.name || "Guest";
            text.textContent = message.message || "";

            item.appendChild(name);
            item.appendChild(text);

            guestbookEntries.appendChild(item);

        });

    }

    if (
        guestbookForm &&
        guestName &&
        guestMessage &&
        guestbookEntries
    ) {

        displayGuestbook();

        guestbookForm.addEventListener("submit", event => {

            event.preventDefault();

            const name = guestName.value.trim() || "Guest";
            const message = guestMessage.value.trim();

            if (!message) return;

            if (message.length > 180) {

                alert("Your message is too long.");

                return;

            }

            const messages = getGuestbookMessages();

            messages.push({

                name: name.substring(0, 35),
                message: message.substring(0, 180),
                date: new Date().toISOString()

            });

            try {

                localStorage.setItem(
                    GUESTBOOK_KEY,
                    JSON.stringify(messages.slice(-20))
                );

                guestbookForm.reset();

                displayGuestbook();

            } catch (error) {

                alert("Unable to save your message in this browser.");

            }

        });

    }


    /* =====================================
       14. BACK TO TOP BUTTON
    ===================================== */

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 350) {
                backToTop.classList.add("visible");
            } else {
                backToTop.classList.remove("visible");
            }

        });

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================
       15. SCROLL REVEAL ANIMATIONS
    ===================================== */

    const revealElements = document.querySelectorAll(
        "section h2, .skill-card, .project-card, .feature-panel, #about p, .contact-info"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    revealObserver.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.1
        });

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("active");
        });

    }


    /* =====================================
       16. CONSOLE WELCOME MESSAGE
    ===================================== */

    console.log(
        "%cWelcome to Ian's Portfolio!",
        "color: #ff9d45; font-size: 20px; font-weight: bold;"
    );

    console.log(
        "%cCurious about how this website works? Explore the code!",
        "color: #3fb950; font-size: 13px;"
    );

});


/* =========================================
   17. AUTOMATIC GITHUB PROJECT INTEGRATION
========================================= */

async function loadGitHubProjects() {

    const projectsContainer =
        document.getElementById("github-projects");

    if (!projectsContainer) return;

    try {

        const response = await fetch("./github-projects.json");

        if (!response.ok) {
            throw new Error("Unable to load project data.");
        }

        const repositories = await response.json();

        if (!Array.isArray(repositories)) {
            throw new Error("Invalid GitHub project data.");
        }

        projectsContainer.replaceChildren();

        if (repositories.length === 0) {

            projectsContainer.textContent =
                "No public projects found yet.";

            return;

        }

        repositories.forEach(repo => {

            const card = document.createElement("div");
            card.className = "github-project-card";

            const title = document.createElement("h4");
            title.textContent = repo.name || "Untitled project";

            const description = document.createElement("p");

            description.textContent =
                repo.description || "No description available yet.";

            const meta = document.createElement("div");
            meta.className = "github-project-meta";

            meta.textContent =
                `Language: ${repo.language || "Not specified"} | ⭐ ${repo.stars ?? 0} | Forks: ${repo.forks ?? 0}`;

            const link = document.createElement("a");

            link.href = repo.url;
            link.textContent = "View on GitHub";
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            card.appendChild(title);
            card.appendChild(description);
            card.appendChild(meta);
            card.appendChild(link);

            projectsContainer.appendChild(card);

        });

    } catch (error) {

        console.error("GitHub error:", error);

        projectsContainer.textContent =
            "Unable to load projects. Please try again later.";

    }

}

loadGitHubProjects();