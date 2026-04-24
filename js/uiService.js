// ✅ GET ELEMENTS FIRST
const loginPage = document.getElementById("loginPage");
const signupPage = document.getElementById("signupPage");
const dashboardPage = document.getElementById("dashboardPage");
const employeePage = document.getElementById("employeePage");
const navbar = document.getElementById("navbar");

// optional (if used later)
const formPage = document.getElementById("formPage");
const viewPage = document.getElementById("viewPage");

// ==========================
// HIDE ALL
// ==========================
function hideAll() {
  loginPage.style.display = "none";
  signupPage.style.display = "none";
  dashboardPage.style.display = "none";
  employeePage.style.display = "none";

  if (formPage) formPage.style.display = "none";
  if (viewPage) viewPage.style.display = "none";

  navbar.style.display = "none";
}

// ==========================
// SHOW PAGES
// ==========================
function showLogin() {
  hideAll();
  loginPage.style.display = "block";
}

function showSignup() {
  hideAll();
  signupPage.style.display = "block";
}

function showDashboard() {
  hideAll();
  navbar.style.display = "flex";
  dashboardPage.style.display = "block";
  loadDashboard();
}

function showEmployees() {
  hideAll();
  navbar.style.display = "flex";
  employeePage.style.display = "block";
  loadEmployees();
}
