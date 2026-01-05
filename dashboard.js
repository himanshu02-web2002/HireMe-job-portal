// Protect Dashboard
const user = JSON.parse(localStorage.getItem("hireme_user"));
if (!user) {
    alert("Please login first.");
    window.location.href = "login.html";
}

// Load Applications
async function loadApplications() {
    const res = await fetch(`http://localhost:5000/api/user/applications?user_id=${user.id}`);
    const apps = await res.json();

    const tbody = document.querySelector("#applicationsTable tbody");
    tbody.innerHTML = "";

    if (!apps.length) {
        tbody.innerHTML = `<tr><td colspan="4">No job applications yet</td></tr>`;
        return;
    }

    apps.forEach(app => {
        tbody.innerHTML += `
            <tr>
                <td>${app.title}</td>
                <td>${app.company}</td>
                <td>${app.location}</td>
                <td>${app.applied_on}</td>
            </tr>
        `;
    });
}

loadApplications();
