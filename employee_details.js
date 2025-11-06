const employees = [
    { id : 1, name: 'Alice Johnson', age: 30, department: 'HR', salary: '$5000' },
    { id : 2, name: 'Bob Smith', age: 45, department: 'Engineering', salary: '$8000' },
    { id : 3, name: 'Charlie Brown', age: 28, department: 'Marketing', salary: '$4500' },
    { id : 4, name: 'Diana Prince', age: 35, department: 'Finance', salary: '$7000' }
];
    
function displayEmployees() {
    const totalEmployees = employees.map(employees => `<p>${employees.id} : ${employees.name} - ${employees.age} - ${employees.department} - ${employees.salary}</p>`).join('');
    document.getElementById('employeesDetails').innerHTML = totalEmployees;
}

function calculateTotalSalaries() {
    const totalSalaries = employees.reduce((total, employee) => total + employee.salary, 0);
    alert(`Total Salary Expenditure: $${totalSalaries}`);
}

function displayHREmployees() {
    const hrEmployees = employees.filter(employee => employee.department === 'HR');
    const hrEmployeeDetails = hrEmployees.map(employee => `<p>${employee.id} : ${employee.name} - ${employee.age} - ${employee.department} - ${employee.salary}</p>`).join('');
    document.getElementById('employeesDetails').innerHTML = hrEmployeeDetails;
}

function findEmployeeById(id) {
    const foundEmployee = employees.find(employee => employee.id === id);
    if (foundEmployee) {
      document.getElementById('employeesDetails').innerHTML =`<p>${foundEmployee.id}: ${foundEmployee.name}: ${foundEmployee.name} - ${foundEmployee.department} - $${foundEmployee.salary}</p>`;
      }
      else{
        document.getElementById('employeesDetails').innerHTML = 'no employee has been found with this ID';
       }
}