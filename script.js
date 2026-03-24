let posts = [];
let uploads = [];
let skills = {};

let companyMap = {
  "Web": ["Google", "Amazon", "Infosys"],
  "AI": ["OpenAI", "NVIDIA", "Microsoft"],
  "Data": ["IBM", "Accenture", "Deloitte"],
  "Machine Learning": ["Tesla", "Meta", "Google"],
  "Design": ["Adobe", "Figma", "Canva"],
  "Hackathon": ["Startups", "Tech Labs"]
};

// NAVIGATION
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.navbar button').forEach(btn => {
    btn.classList.toggle('active-nav', btn.dataset.section === id);
  });
}

// ADD POST
function addPost() {
  let text = document.getElementById("postInput").value;
  if (!text) return;

  posts.unshift({ text, createdAt: new Date() });
  detectSkills(text);

  renderPosts();
  updateDashboard();
  analyzeResume();

  document.getElementById("postInput").value = "";
}

// SHOW POSTS
function renderPosts() {
  let feed = document.getElementById("feed");
  feed.innerHTML = "";

  if (posts.length === 0) {
    feed.innerHTML = `<div class="card">No posts yet. Share your first milestone to start building your student brand.</div>`;
    return;
  }

  posts.forEach(p => {
    let div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `
      <strong>Student Update</strong>
      <p>${escapeHtml(p.text)}</p>
      <small>${formatTime(p.createdAt)}</small>
    `;
    feed.appendChild(div);
  });
}

// UPLOAD
function uploadItem() {
  let title = document.getElementById("title").value;
  let type = document.getElementById("type").value;

  if (!title) return;

  uploads.unshift({ title, type, createdAt: new Date() });
  detectSkills(title);

  renderUploads();
  updateDashboard();
  analyzeResume();

  document.getElementById("title").value = "";
}

// SHOW UPLOADS
function renderUploads() {
  let container = document.getElementById("uploads");
  container.innerHTML = "";

  if (uploads.length === 0) {
    container.innerHTML = `<div class="card">No uploads yet. Add a project or certificate to strengthen your profile.</div>`;
    return;
  }

  uploads.forEach(item => {
    let div = document.createElement("div");
    div.className = "upload-item";
    div.innerHTML = `<strong>${item.type}</strong><br>${escapeHtml(item.title)}<br><small>${formatTime(item.createdAt)}</small>`;
    container.appendChild(div);
  });
}

// SKILL DETECTION
function detectSkills(text) {
  let keywords = ["AI", "Web", "Data", "Machine Learning", "Design", "Hackathon"];

  keywords.forEach(skill => {
    if (text.toLowerCase().includes(skill.toLowerCase())) {
      skills[skill] = (skills[skill] || 0) + 1;
    }
  });

  updateSkills();
}

// UPDATE SKILLS
function updateSkills() {
  document.getElementById("skills").innerText =
    Object.keys(skills).join(", ") || "None";
}

// DASHBOARD UPDATE
function updateDashboard() {
  document.getElementById("totalPosts").innerText = posts.length;
  document.getElementById("totalUploads").innerText = uploads.length;

  let sorted = Object.entries(skills).sort((a, b) => b[1] - a[1]);

  let topSkill = sorted.length ? sorted[0][0] : "None";
  document.getElementById("topSkill").innerText = topSkill;

  document.getElementById("activity").innerText =
    "You are actively building your profile and consistency.";

  suggestCompanies(topSkill);
  suggestImprovements(sorted);
}

// COMPANY SUGGESTIONS
function suggestCompanies(skill) {
  let companies = companyMap[skill] || ["Explore more skills"];

  document.getElementById("companies").innerText =
    companies.join(", ");
}

// IMPROVEMENTS
function suggestImprovements(sortedSkills) {
  let allSkills = ["AI", "Web", "Data", "Machine Learning", "Design"];
  
  let userSkills = sortedSkills.map(s => s[0]);

  let missing = allSkills.filter(skill => !userSkills.includes(skill));

  document.getElementById("improvement").innerText =
    missing.length
      ? "Improve: " + missing.join(", ")
      : "Great profile!";
}

// RESUME BUILDER
function analyzeResume() {
  let sorted = Object.entries(skills).sort((a, b) => b[1] - a[1]);

  let strong = sorted.length ? sorted[0][0] : "None";

  let suggestion = "Add more projects";

  if (strong === "AI") suggestion = "Build ML projects";
  if (strong === "Web") suggestion = "Build full-stack apps";
  if (strong === "Data") suggestion = "Work on dashboards";

  document.getElementById("resumeAnalysis").innerHTML =
    `<i class="bi bi-check-circle"></i> Strong Skill: <b>${strong}</b><br>
     <i class="bi bi-graph-up-arrow"></i> Improve: Add diverse skills<br>
     <i class="bi bi-lightbulb"></i> Suggestion: ${suggestion}`;
}

function formatTime(dateValue) {
  if (!dateValue) return "Just now";
  return new Date(dateValue).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// Initial dashboard content and active navigation state
updateDashboard();
analyzeResume();
showSection("dashboard");