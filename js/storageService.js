const StorageService = (function () {
  function _headers() {
    const token = AuthService.getToken?.();
    const headers = {
      "Content-Type": "application/json",
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    return headers;
  }

  // GET all employees
  async function getAll() {
    const res = await fetch(`${API_BASE_URL}/Employees`, {
      method: "GET",
      headers: _headers(),
    });

    return res.json();
  }

  // ADD employee
  async function add(emp) {
    const res = await fetch(`${API_BASE_URL}/Employees`, {
      method: "POST",
      headers: _headers(),
      body: JSON.stringify(emp),
    });

    return res.json();
  }

  return {
    getAll,
    add,
  };
})();
