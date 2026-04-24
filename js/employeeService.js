function getEmployees() {
  if (typeof global !== "undefined" && global.data) {
    return global.data;
  }

  let data = localStorage.getItem("employees");

  if (!data) return [];

  try {
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveEmployees(list) {
  localStorage.setItem("employees", JSON.stringify(list));
}

function getById(id) {
  return getEmployees().find((e) => e.id === id);
}

if (typeof module !== "undefined") {
  module.exports = { getEmployees, saveEmployees, getById };
}
