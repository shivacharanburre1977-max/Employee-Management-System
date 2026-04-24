global.localStorage = {
  data: {},
  getItem: function (key) {
    return this.data[key] || null;
  },
  setItem: function (key, value) {
    this.data[key] = value;
  },
  removeItem: function (key) {
    delete this.data[key];
  },
};

const data = require("../js/data");
global.data = data;

const emp = require("../js/employeeService");

test("employees exist", () => {
  const list = emp.getEmployees();
  expect(Array.isArray(list)).toBe(true);
  expect(list.length).toBeGreaterThan(0);
});
