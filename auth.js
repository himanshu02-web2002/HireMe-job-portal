// Register
document.getElementById("register-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById("reg-name").value,
    email: document.getElementById("reg-email").value,
    password: document.getElementById("reg-password").value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    alert(data.message || "Registered successfully!");
    if (res.ok) window.location.href = "login.html";
  } catch (err) {
    console.error(err);
    alert("Error during registration.");
  }
});

// Login
document.getElementById("login-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const payload = {
    email: document.getElementById("login-email").value,
    password: document.getElementById("login-password").value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Invalid credentials");
      return;
    }
    localStorage.setItem("hireme_user", JSON.stringify(data.user));
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } catch (err) {
    console.error(err);
    alert("Error during login.");
  }
});

// Logout
document.getElementById("logout-btn")?.addEventListener("click", () => {
  localStorage.removeItem("hireme_user");
  window.location.href = "index.html";
});
