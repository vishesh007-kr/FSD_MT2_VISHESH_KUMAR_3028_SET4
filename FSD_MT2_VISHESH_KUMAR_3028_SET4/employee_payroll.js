if (!db.getCollectionNames().includes("employees")) {
  db.createCollection("employees");
}

db.employees.insertOne({
  name: "Vishesh Kumar",
  department: "Engineering",
  salary: 75000,
  joiningYear: 2022,
});

db.employees.insertMany([
  { name: "Vedansh Tyagi", department: "Engineering", salary: 92000, joiningYear: 2020 },
  { name: "Vivek Maurya", department: "HR", salary: 58000, joiningYear: 2021 },
  { name: "Vikas Yadav", department: "Sales", salary: 81000, joiningYear: 2019 },
]);

db.employees.aggregate([
  {
    $group: {
      _id: "$department",
      employeeCount: { $sum: 1 },
      averageSalary: { $avg: "$salary" },
      maximumSalary: { $max: "$salary" },
    },
  },
  { $sort: { _id: 1 } },
]).forEach(printjson);

db.employees.find({}, { _id: 0, name: 1, department: 1, salary: 1 })
  .sort({ salary: -1, _id: 1 })
  .limit(3)
  .forEach(printjson);

const departmentToRaise = "Engineering";
const raiseResult = db.employees.updateMany(
  { department: departmentToRaise },
  { $mul: { salary: 1.1 } },
);
print(`Raised ${raiseResult.modifiedCount} employee(s) in ${departmentToRaise}.`);
