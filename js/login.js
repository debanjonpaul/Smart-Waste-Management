// Login logic placeholder
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const role = document.getElementById("role").value;
    if (role === "admin") window.location.href = "admin_dashboard.html";
    else if (role === "collector") window.location.href = "collector_dashboard.html";
    else window.location.href = "citizen_dashboard.html";
  });