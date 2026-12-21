async function loadProjects() {
    const box = document.querySelector("#project-list");
    try {
    const res = await fetch("data/projects.json");
    const projects = await res.json();
    box.innerHTML = projects.map(p => `
    <article class="card">
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <small>${p.tech.join(" | ")}</small><br>
    <a href="${p.link}">View</a>
    </article>`).join("");
    } catch (err) {
    box.textContent = "Could not load projects.";
    }
    }
    loadProjects();