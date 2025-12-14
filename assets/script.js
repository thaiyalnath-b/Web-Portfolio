function saveData() {
    const data = {
        name: document.getElementById("name").value,
        about: document.getElementById("about").value,
        skills: document.getElementById("skills").value.split(","),
        projects: document.getElementById("projects").value.split(","),
        email: document.getElementById("email").value
    };

    localStorage.setItem("portfolioData", JSON.stringify(data));
    window.location.href = "template-select.html";
}

function goTemplate() {
    window.location.href = "template1/home.html"
}

function loadData() {
    const data = JSON.parse(localStorage.getItem("portfolioData"));
    if (!data) return;

    if (document.getElementById("name"))
        document.getElementById("name").innerText = data.name;

    if (document.getElementById("about"))
        document.getElementById("about").innerText = data.about;

    if (document.getElementById("email"))
        document.getElementById("email").innerText = data.email;

    const skillsE1 = document.getElementById("skills");
    if (skillsE1) {
        skillsE1.innerHTML = "";
        data.skills.forEach(skill => {
            skillsE1.innerHTML += `<li>${skill.trim()}</li>`
        });
    }

    const projectsE1 = document.getElementById("projects");
    if (projectsE1) {
        projectsE1.innerHTML = "";
        data.projects.forEach(project => {
            projectsE1.innerHTML += `<li>${project.trim()}</li>`
        });
    }
}