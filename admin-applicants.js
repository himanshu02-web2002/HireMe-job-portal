const params = new URLSearchParams(window.location.search);
const jobId = params.get("job_id");

async function loadApplicants() {
  const res = await fetch(`http://localhost:5000/api/admin/applicants?job_id=${jobId}`);
  const data = await res.json();

  const tbody = document.querySelector("#applicantsTable tbody");
  tbody.innerHTML = "";

  if (!data.length) {
    tbody.innerHTML = "<tr><td colspan='3'>No applicants yet</td></tr>";
    return;
  }

  data.forEach(app => {
    tbody.innerHTML += `
      <tr>
        <td>${app.name}</td>
        <td>${app.email}</td>
        <td>${app.applied_on}</td>
      </tr>
    `;
  });
}

loadApplicants();
