function validateEmployeeForm(data) {
  let errors = {};

  if (!data.firstName || data.firstName.trim() === "") {
    errors.firstName = "First name is required";
  }

  if (!data.lastName || data.lastName.trim() === "") {
    errors.lastName = "Last name is required";
  }

  if (!data.email || data.email.trim() === "") {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(data.email)) {
    errors.email = "Invalid email format";
  }

  if (!data.department || data.department.trim() === "") {
    errors.department = "Department is required";
  }
  if (!data.salary || data.salary <= 0) {
    errors.salary = "Salary must be positive";
  }

  if (!data.status) {
    errors.status = "Status is required";
  }

  return errors;
}
