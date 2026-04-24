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

const dash = require("../js/dashboardService");

beforeEach(() => {
  localStorage.setItem("employees", JSON.stringify(data));
});

test("summary works", () => {
  const s = dash.getSummary();

  expect(s.total).toBeGreaterThan(0);
});
