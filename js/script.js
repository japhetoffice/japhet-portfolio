// Example: dynamically add projects
const projects = [
    { name: "Web Portfolio", link: "https://github.com/japhetoffice/Web-portfolio" },
    { name: "SSAM Plus", link: "#" },
    { name: "TimeGym App", link: "#" }
];

const projectList = document.getElementById("project-list");

projects.forEach(project => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${project.link}" target="_blank">${project.name}</a>`;
    projectList.appendChild(li);
});
