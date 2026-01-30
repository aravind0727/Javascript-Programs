let employee = {
  id: 101,
  name: "Aravind",
  role: "Developer",
  salary: 30000,

  getDetails: function () {
    return (
      "Name: " + this.name + ", Role: " + this.role + ", Salary: " + this.salary
    );
  },
};

console.log(employee.getDetails());
