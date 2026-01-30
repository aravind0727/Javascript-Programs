let employees = [
  { id: 101, name: "Aravind", role: "Developer", salary: 40000 },
  { id: 102, name: "Ravi", role: "Tester", salary: 30000 },
  { id: 103, name: "Saranya", role: "HR", salary: 35000 },
];

employees.forEach(function (emp) {
  console.log(
    "ID:",
    emp.id,
    "Name:",
    emp.name,
    "Role:",
    emp.role,
    "Salary:",
    emp.salary,
  );
});
