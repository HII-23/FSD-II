const employees = [
    { id: 1, name: 'Alice', position: 'Developer', salary: 20000 },
    { id: 2, name: 'Bob', position: 'Designer', salary: 30000 },
    { id: 3, name: 'Charlie', position: 'Manager', salary: 40000 },
];
// Find an employee with a salary greater than 25,000
const highSalaryEmployee = employees.find(employee => employee.salary > 25000);
if (highSalaryEmployee) {
    console.log('Employee with salary greater than 25000:', highSalaryEmployee);
} else {
    console.log('No employee found with salary greater than 25000');
}