console.log("authService loaded");

window.BASE_URL = "https://localhost:5193/api";


function signup() {
  let users = getUsers();

  users.push({
    username: signupUser.value,
    password: signupPass.value,
  });

  saveUsers(users);

  alert("Signup Success");
  showLogin();
}

window.login = async function () {
  const data = {
    username: document.getElementById("loginUser").value,
    passwordHash: document.getElementById("loginPass").value,
  };

  try {
    const response = await fetch(`${BASE_URL}/Auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const text = await response.text();

    let result;
    try {
      result = JSON.parse(text);
    } catch {
      result = text;
    }

    if (response.ok) {
      localStorage.setItem("token", result.token);

      localStorage.setItem("login", "true");

      localStorage.setItem("role", result.role || "Admin");

      alert("Login successful");
      showDashboard();
    } else {
      alert(result || "Invalid credentials");
    }
  } catch (err) {
    console.error(err);
    alert("Server not reachable");
  }
};


window.logout = function () {
  localStorage.removeItem("token");

  localStorage.removeItem("role");

  localStorage.setItem("login", "false");

  showLogin();
};
