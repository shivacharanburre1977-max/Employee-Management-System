window.onload = function () {
  if (localStorage.getItem("login") === "true") showDashboard();
  else showLogin();

  const role = localStorage.getItem("role");

  if (role !== "Admin") {
    const btn1 = document.getElementById("addBtn");
    const btn2 = document.getElementById("addBtnTop");

    if (btn1) btn1.style.display = "none";
    if (btn2) btn2.style.display = "none";
  }

  const msg = document.getElementById("viewerMsg");
  if (msg) {
    if (role === "Admin") msg.style.display = "none";
    else msg.style.display = "block";
  }
};

const BASE_URL = API_BASE_URL;
let editId = null;

let currentPage = 1;
let pageSize = 5;
let totalEmployees = 0;

function openAddModal() {
  clearForm();
  editId = null;
  enableForm();

  if (localStorage.getItem("role") !== "Admin") {
    document.querySelector("#employeeModal .btn-success").disabled = true;
  } else {
    document.querySelector("#employeeModal .btn-success").disabled = false;
  }

  new bootstrap.Modal(document.getElementById("employeeModal")).show();
}

function clearForm() {
  add_name.value = "";
  add_email.value = "";
  add_dept.value = "";
  add_salary.value = "";
  add_status.value = "Active";
  add_joinDate.value = "";
}

async function loadEmployees() {
  const empTable = document.getElementById("empTable");

  const search = document.getElementById("search").value.toLowerCase();
  const dept = document.getElementById("filterDept").value;
  const status = document.getElementById("filterStatus").value;
  const sortBy = document.getElementById("sortBy")?.value;

  if (search || dept || status) currentPage = 1;

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const res = await fetch(`${BASE_URL}/Employees`, {
    headers: { Authorization: "Bearer " + token },
  });

  let result = await res.json();
  let employees = result.data || result;

  employees = employees.filter((e) => {
    return (
      (e.name?.toLowerCase().includes(search) ||
        e.email?.toLowerCase().includes(search)) &&
      (dept === "" || e.department === dept) &&
      (status === "" || e.status === status)
    );
  });

  if (sortBy === "name") {
    employees.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  } else if (sortBy === "salary") {
    employees.sort((a, b) => (a.salary || 0) - (b.salary || 0));
  } else if (sortBy === "date") {
    employees.sort(
      (a, b) => new Date(a.joiningDate || 0) - new Date(b.joiningDate || 0),
    );
  }

  totalEmployees = employees.length;

  const start = (currentPage - 1) * pageSize;
  const paginatedEmployees = employees.slice(start, start + pageSize);

  document.getElementById("pageInfo").innerText =
    `Showing ${start + 1}-${start + paginatedEmployees.length} of ${totalEmployees} employees`;

  empTable.innerHTML = "";

  paginatedEmployees.forEach((e) => {
    let actions = `
      <button class="btn btn-info btn-sm" onclick="viewEmployee(${e.id})">View</button>
    `;

    if (role === "Admin") {
      actions += `
        <button class="btn btn-warning btn-sm" onclick="editEmployee(${e.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteEmployee(${e.id})">Delete</button>
      `;
    }

    empTable.innerHTML += `
      <tr>
        <td>${e.id}</td>
        <td>${e.name || e.email?.split("@")[0] || "No Name"}</td>
        <td>${e.email}</td>
        <td>${e.department}</td>
        <td>₹${e.salary}</td>
        <td>${e.joiningDate?.split("T")[0]}</td>
        <td>${e.status}</td>
        <td>${actions}</td>
      </tr>
    `;
  });
}

function nextPage() {
  const totalPages = Math.ceil(totalEmployees / pageSize);
  if (currentPage < totalPages) {
    currentPage++;
    loadEmployees();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    loadEmployees();
  }
}

async function viewEmployee(id) {
  await editEmployee(id);
  disableForm();
}

async function editEmployee(id) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}/Employees/${id}`, {
    headers: { Authorization: "Bearer " + token },
  });

  const e = await res.json();

  add_name.value = e.name;
  add_email.value = e.email;
  add_dept.value = e.department;
  add_salary.value = e.salary;
  add_status.value = e.status;
  add_joinDate.value = e.joiningDate.split("T")[0];

  editId = id;

  enableForm();

  new bootstrap.Modal(document.getElementById("employeeModal")).show();
}

function disableForm() {
  document
    .querySelectorAll("#employeeModal input, #employeeModal select")
    .forEach((el) => (el.disabled = true));
}

function enableForm() {
  document
    .querySelectorAll("#employeeModal input, #employeeModal select")
    .forEach((el) => (el.disabled = false));
}

async function saveNewEmployee() {
  if (!add_name.value.trim()) {
    add_name.style.border = "2px solid red";
    return;
  } else add_name.style.border = "";

  if (!add_email.value.trim()) {
    add_email.style.border = "2px solid red";
    return;
  } else add_email.style.border = "";

  if (!add_dept.value.trim()) {
    add_dept.style.border = "2px solid red";
    return;
  } else add_dept.style.border = "";

  if (!add_salary.value) {
    add_salary.style.border = "2px solid red";
    return;
  } else add_salary.style.border = "";

  if (!add_joinDate.value) {
    add_joinDate.style.border = "2px solid red";
    return;
  } else add_joinDate.style.border = "";

  const emp = {
    name: add_name.value,
    email: add_email.value,
    department: add_dept.value,
    salary: parseFloat(add_salary.value),
    status: add_status.value,
    joiningDate: add_joinDate.value,
  };

  const token = localStorage.getItem("token");

  const url = editId
    ? `${BASE_URL}/Employees/${editId}`
    : `${BASE_URL}/Employees`;

  const method = editId ? "PUT" : "POST";

  await fetch(url, {
    method: method,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(emp),
  });

  alert(editId ? "Updated ✅" : "Added ✅");

  const modalEl = document.getElementById("employeeModal");
  let modal = bootstrap.Modal.getInstance(modalEl);
  if (!modal) modal = new bootstrap.Modal(modalEl);
  modal.hide();

  loadEmployees();
  loadDashboard();
}

let deleteId = null;

function deleteEmployee(id) {
  deleteId = id;

  const modal = new bootstrap.Modal(document.getElementById("deleteModal"));
  modal.show();
}

async function confirmDelete() {
  const token = localStorage.getItem("token");

  await fetch(`${BASE_URL}/Employees/${deleteId}`, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  loadEmployees();
  loadDashboard();

  const modal = bootstrap.Modal.getInstance(
    document.getElementById("deleteModal"),
  );
  modal.hide();
}
