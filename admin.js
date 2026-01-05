// LOAD ALL JOBS IN ADMIN PANEL
async function loadAdminJobs() {
    const res = await fetch("http://localhost:5000/api/admin/jobs");
    const jobs = await res.json();

    const tbody = document.querySelector("#job-table tbody");
    tbody.innerHTML = "";

    jobs.forEach(job => {
        tbody.innerHTML += `
        <tr>
          <td>${job.title}</td>
          <td>${job.company}</td>
          <td>${job.location}</td>
          <td>
            <button onclick="editJob(${job.id})" class="btn-primary small">Edit</button>
            <button onclick="deleteJob(${job.id})" class="btn-outline small">Delete</button>
            <a href="applicants.html?job_id=${job.id}" class="btn-primary small">Applicants</a>
          </td>
        </tr>
        `;
    });
}

// EDIT JOB
async function editJob(id) {
    const title = prompt("Enter new job title:");
    const company = prompt("Enter new company name:");
    const location = prompt("Enter new job location:");

    await fetch(`http://localhost:5000/api/admin/jobs/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ title, company, location })
    });

    loadAdminJobs();
}

// DELETE JOB
async function deleteJob(id) {
    if (!confirm("Delete this job?")) return;

    await fetch(`http://localhost:5000/api/admin/jobs/${id}`, {
        method: "DELETE"
    });

    loadAdminJobs();
}

loadAdminJobs();
