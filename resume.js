const form = document.getElementById("resume-form");

function updatePreview() {
  document.getElementById("prev-name").textContent =
    document.getElementById("name").value || "Your Name";

  const email = document.getElementById("email").value || "email@example.com";
  const phone = document.getElementById("phone").value || "+91-XXXXXXXXXX";
  document.getElementById("prev-email").textContent = `${email} | ${phone}`;

  document.getElementById("prev-summary").textContent =
    document.getElementById("summary").value ||
    "Your professional summary will appear here.";

  const skillsStr = document.getElementById("skills").value;
  const skillsList = document.getElementById("prev-skills");
  skillsList.innerHTML = "";
  if (skillsStr) {
    skillsStr.split(",").map((s) => s.trim()).forEach((skill) => {
      if (!skill) return;
      const li = document.createElement("li");
      li.textContent = skill;
      skillsList.appendChild(li);
    });
  }

  document.getElementById("prev-experience").textContent =
    document.getElementById("experience").value || "";
  document.getElementById("prev-education").textContent =
    document.getElementById("education").value || "";
}

["name","email","phone","summary","skills","experience","education"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", updatePreview);
});

form?.addEventListener("submit", async (e) => {
  e.preventDefault();
  updatePreview();

  const payload = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    summary: document.getElementById("summary").value,
    skills: document.getElementById("skills").value,
    experience: document.getElementById("experience").value,
    education: document.getElementById("education").value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/resume", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    alert(data.message || "Resume saved!");
  } catch (err) {
    console.error(err);
    alert("Error saving resume (check backend).");
  }
});
