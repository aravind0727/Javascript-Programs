let employee = {
  id: 101,
  name: "Aravind",
  role: "Developer",
  salary: 30000,
  address: {
    city: "Hyderabad",
    state: "Telangana",
    pincode: 500001,
  },
};

delete employee.address.pincode;

console.log(employee);
