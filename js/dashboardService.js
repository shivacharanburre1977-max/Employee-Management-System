async function loadDashboard() {
  const token = localStorage.getItem("token");

  const res = await fetch(`${API_BASE_URL}/Employees`, {
    headers: {
      Authorization: "Bearer " + token,
    },
  });

  if (!res.ok) {
    alert("Failed to load dashboard ❌");
    return;
  }

  const employees = await res.json();

  const total = employees.length;
  const active = employees.filter((e) => e.status === "Active").length;
  const inactive = total - active;
  const departments = [...new Set(employees.map((e) => e.department))].length;

  document.getElementById("dashboardCards").innerHTML = `
  <div class="col-md-3">
    <div class="card custom-card position-relative">
      <div class="top-line bg-primary"></div>
      <div class="d-flex align-items-center">
        <div class="icon-box bg-primary-subtle text-primary me-3">👥</div>
        <div>
          <h4 class="mb-0 fw-bold text-primary">${total}</h4>
          <div class="card-label">TOTAL EMPLOYEES</div>
        </div>
      </div>
    </div>
  </div>

  <div class="col-md-3">
    <div class="card custom-card position-relative">
      <div class="top-line bg-success"></div>
      <div class="d-flex align-items-center">
        <div class="icon-box bg-success-subtle text-success me-3">✔</div>
        <div>
          <h4 class="mb-0 fw-bold text-success">${active}</h4>
          <div class="card-label">ACTIVE</div>
        </div>
      </div>
    </div>
  </div>

  <div class="col-md-3">
    <div class="card custom-card position-relative">
      <div class="top-line bg-danger"></div>
      <div class="d-flex align-items-center">
        <div class="icon-box bg-danger-subtle text-danger me-3">👤</div>
        <div>
          <h4 class="mb-0 fw-bold text-danger">${inactive}</h4>
          <div class="card-label">INACTIVE</div>
        </div>
      </div>
    </div>
  </div>

  <div class="col-md-3">
    <div class="card custom-card position-relative">
      <div class="top-line bg-warning"></div>
      <div class="d-flex align-items-center">
        <div class="icon-box bg-warning-subtle text-warning me-3">🏢</div>
        <div>
          <h4 class="mb-0 fw-bold text-warning">${departments}</h4>
          <div class="card-label">DEPARTMENTS</div>
        </div>
      </div>
    </div>
  </div>
  `;

  const deptCounts = {};
  employees.forEach((e) => {
    if (e.department) {
      deptCounts[e.department] = (deptCounts[e.department] || 0) + 1;
    }
  });

  const colors = {
    Engineering: "bg-primary",
    Marketing: "bg-warning",
    HR: "bg-info",
    Finance: "bg-success",
    Operations: "bg-dark",
  };

  let deptHTML = `
    <div class="row fw-bold mb-2">
      <div class="col-4">Department</div>
      <div class="col-2">Count</div>
      <div class="col-4">Distribution</div>
      <div class="col-2">%</div>
    </div>
  `;

  for (let dept in deptCounts) {
    const percent = Math.round((deptCounts[dept] / total) * 100);

    deptHTML += `
      <div class="row align-items-center mb-2">
        <div class="col-4">
          <span class="badge ${colors[dept] || "bg-secondary"}">${dept}</span>
        </div>
        <div class="col-2">${deptCounts[dept]}</div>
        <div class="col-4">
          <div class="progress" style="height:6px;">
            <div class="progress-bar ${colors[dept] || "bg-secondary"}"
                 style="width:${percent}%"></div>
          </div>
        </div>
        <div class="col-2">${percent}%</div>
      </div>
    `;
  }

  document.getElementById("deptBreakdown").innerHTML = deptHTML;

  const recent = employees.slice(-5).reverse();
  let recentHTML = "";

  recent.forEach((e) => {
    const initials = e.name
      .split(" ")
      .map((n) => n[0])
      .join("");

    const statusClass = e.status === "Active" ? "bg-success" : "bg-danger";

    recentHTML += `
    <div class="d-flex justify-content-between align-items-center border-bottom py-2">
      <div class="d-flex align-items-center">
        <div class="rounded-circle bg-primary text-white d-flex justify-content-center align-items-center me-3"
             style="width:40px;height:40px;">
          ${initials}
        </div>

        <div>
          <div class="fw-bold">${e.name}</div>
          <small class="text-muted">${e.department}</small>
        </div>
      </div>

      <div>
        <span class="badge bg-dark me-2">${e.department}</span>
        <span class="badge ${statusClass}">${e.status}</span>
      </div>
    </div>
    `;
  });

  document.getElementById("recentEmployees").innerHTML = recentHTML;
}
