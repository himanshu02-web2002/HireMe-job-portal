document.getElementById("career-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const q1 = document.getElementById("q1").value;
  const q2 = document.getElementById("q2").value;
  const q3 = document.getElementById("q3").value;

  const payload = { q1, q2, q3 };

  try {
    const res = await fetch("http://localhost:5000/api/career", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    const resultDiv = document.getElementById("career-result");
    resultDiv.innerHTML = `
      <h3>Recommended Careers:</h3>
      <ul>
        ${data.recommendations.map((r) => `<li>${r}</li>`).join("")}
      </ul>
    `;
  } catch (err) {
    console.error(err);
    alert("Error generating recommendations (check backend).");
  }
});
