// Function to create project list item with edit/delete buttons
function createProjectItem(name) {
  const li = document.createElement("li");
  li.textContent = name;

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  editBtn.onclick = () => editProject(li);

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = () => deleteProject(li);

  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  return li;
}

// Add new project
function addProject() {
  const input = document.getElementById("new-project");
  const projectName = input.value.trim();

  if (projectName !== "") {
    const li = createProjectItem(projectName);
    document.getElementById("project-list").appendChild(li);
    input.value = "";
    saveProjects();
  } else {
    alert("Please enter a project name!");
  }
}

// Edit project
function editProject(li) {
  const newName = prompt("Edit project name:", li.firstChild.textContent);
  if (newName && newName.trim() !== "") {
    li.firstChild.textContent = newName.trim();
    saveProjects();
  }
}

// Delete project
function deleteProject(li) {
  li.remove();
  saveProjects();
}

// Save projects to localStorage
function saveProjects() {
  const projects = [];
  const listItems = document.querySelectorAll("#project-list li");
  listItems.forEach(li => projects.push(li.firstChild.textContent));
  localStorage.setItem("projects", JSON.stringify(projects));
}

// Load projects from localStorage
function loadProjects() {
  const storedProjects = JSON.parse(localStorage.getItem("projects"));
  const projectList = document.getElementById("project-list");
  projectList.innerHTML = "";

  if (storedProjects) {
    storedProjects.forEach(name => {
      const li = createProjectItem(name);
      projectList.appendChild(li);
    });
  } else {
    // Default projects (first load)
    ["Air Quality Prediction", "Retail Sales Forecasting", "Movie Recommendation System", "Portfolio Website"].forEach(name => {
      const li = createProjectItem(name);
      projectList.appendChild(li);
    });
  }
}

// Run when page loads
window.onload = loadProjects;
