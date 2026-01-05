// Load jobs from backend
async function loadJobs() {
  const keyword = document.getElementById("jobs-keyword").value;
  const location = document.getElementById("jobs-location").value;
  let url = "http://localhost:5000/api/jobs";
  const params = [];
  if (keyword) params.push(`q=${encodeURIComponent(keyword)}`);
  if (location) params.push(`location=${encodeURIComponent(location)}`);
  if (params.length) url += "?" + params.join("&");

  try {
    const res = await fetch(url);
    const jobs = await res.json();
    const container = document.getElementById("jobs-list");
    container.innerHTML = "";

    if (!jobs.length) {
      container.innerHTML = "<p>No jobs found.</p>";
      return;
    }

    jobs.forEach((job) => {
      const div = document.createElement("div");
      div.className = "job-card";
      div.innerHTML = `
        <h3>${job.title}</h3>
        <p class="job-meta">${job.company} • ${job.location}</p>
        <p>${job.description}</p>
        <div class="job-actions">
          <span>₹ ${job.salary || "Not Disclosed"}</span>
          <button class="btn-primary small" data-id="${job.id}">Apply</button>
        </div>
      `;
      container.appendChild(div);
    });
  } catch (err) {
    console.error(err);
  }
}

document.getElementById("jobs-search-btn")?.addEventListener("click", loadJobs);
window.addEventListener("DOMContentLoaded", loadJobs);

// Apply button handler
document.addEventListener("click", async (e) => {
  if (e.target.matches(".btn-primary.small")) {
    const jobId = e.target.dataset.id;

    // Check login
    const user = JSON.parse(localStorage.getItem("hireme_user"));
    if (!user) {
      alert("Please login to apply for this job");
      window.location.href = "login.html";
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/apply", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ user_id: user.id, job_id: jobId })
      });
      const data = await res.json();
      alert(data.message);
    } catch (err) {
      console.error(err);
      alert("Error applying. Check backend.");
    }
  }
});
